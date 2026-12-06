// 6talk — servidor em tempo real
// Chat em texto (salas + DMs) + sinalização WebRTC para chamadas de voz em grupo.
// Sem build step: Node puro + Express + Socket.IO. Histórico salvo em data/messages.json
const express = require('express');
const http = require('http');
const fs = require('fs');
const path = require('path');
const { Server } = require('socket.io');

const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data', 'messages.json');
const MAX_HISTORY = 200;

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*', methods: ['GET', 'POST'] } });

app.use(express.static(path.join(__dirname, 'public')));
app.get('/health', (_req, res) => res.json({ ok: true, app: '6talk-server' }));

// ---- Salas fixas (ids estáveis; nomes traduzidos no cliente) ----
const TEXT_ROOMS = [
  { id: 'livre', key: 'room_livre', level: 'all' },
  { id: 'primeiros-passos', key: 'room_primeiros', level: 'beginner' },
  { id: 'viagens', key: 'room_viagens', level: 'all' },
  { id: 'trabalho', key: 'room_trabalho', level: 'intermediate' },
  { id: 'filmes', key: 'room_filmes', level: 'all' },
  { id: 'debate', key: 'room_debate', level: 'advanced' },
];
const VOICE_ROOMS = [
  { id: 'voz-guiada', key: 'voice_guiada' },
  { id: 'voz-clube', key: 'voice_clube' },
  { id: 'voz-entrevista', key: 'voice_entrevista' },
];

// ---- Estado em memória ----
const users = new Map(); // socketId -> { id, nickname, level, effect }
const nickToSocket = new Map(); // nickname (lower) -> socketId
const customRooms = []; // { id, name, creator }
const history = new Map(); // roomId -> [message]
const voiceParticipants = new Map(); // voiceRoomId -> Map(socketId -> { nickname, level, effect, muted })

// ---- Persistência do histórico ----
function loadHistory() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
      for (const [roomId, msgs] of Object.entries(data)) history.set(roomId, msgs);
      console.log(`[6talk] Histórico carregado: ${[...history.values()].reduce((n, m) => n + m.length, 0)} mensagens`);
    }
  } catch (e) { console.warn('[6talk] Não foi possível carregar histórico:', e.message); }
}
let saveTimer = null;
function saveHistory() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
      fs.writeFileSync(DATA_FILE, JSON.stringify(Object.fromEntries(history), null, 2));
    } catch (e) { console.warn('[6talk] Falha ao salvar histórico:', e.message); }
  }, 500);
}
loadHistory();

function allRooms() {
  return [...TEXT_ROOMS, ...customRooms.map(r => ({ id: r.id, key: null, name: r.name, custom: true, level: 'all' }))];
}
function roomMembers(roomId) {
  return [...(io.sockets.adapter.rooms.get(roomId) || [])]
    .map(id => users.get(id)).filter(Boolean)
    .map(u => ({ nickname: u.nickname, level: u.level, effect: u.effect }));
}
function broadcastPresence() {
  const online = [...users.values()].map(u => ({ nickname: u.nickname, level: u.level, effect: u.effect, room: u.room || null }));
  io.emit('presence', { online, count: online.length });
}
function voiceList(roomId) {
  const m = voiceParticipants.get(roomId);
  return m ? [...m.values()] : [];
}

io.on('connection', (socket) => {
  console.log('[6talk] conectado:', socket.id);

  socket.emit('rooms', { text: allRooms(), voice: VOICE_ROOMS });

  socket.on('register', ({ nickname, level, effect } = {}, ack) => {
    const nick = String(nickname || '').trim();
    if (!nick || nick.length < 2 || nick.length > 20) return ack?.({ ok: false, error: 'invalid_nickname' });
    if (nickToSocket.has(nick.toLowerCase())) return ack?.({ ok: false, error: 'nickname_taken' });
    const user = { id: socket.id, nickname: nick, level: level || 'beginner', effect: effect || 'none', room: null };
    users.set(socket.id, user);
    nickToSocket.set(nick.toLowerCase(), socket.id);
    ack?.({ ok: true, user });
    broadcastPresence();
  });

  socket.on('joinRoom', ({ roomId } = {}, ack) => {
    const user = users.get(socket.id);
    if (!user) return ack?.({ ok: false, error: 'not_registered' });
    if (user.room) socket.leave(user.room);
    user.room = roomId;
    socket.join(roomId);
    socket.emit('history', { roomId, messages: history.get(roomId) || [] });
    io.to(roomId).emit('roomMembers', { roomId, members: roomMembers(roomId) });
    ack?.({ ok: true });
    broadcastPresence();
  });

  socket.on('createRoom', ({ name } = {}, ack) => {
    const n = String(name || '').trim();
    if (!n || n.length > 40) return ack?.({ ok: false, error: 'invalid_room' });
    const room = { id: 'custom-' + Date.now().toString(36), name: n, creator: users.get(socket.id)?.nickname || '?' };
    customRooms.push(room);
    io.emit('rooms', { text: allRooms(), voice: VOICE_ROOMS });
    ack?.({ ok: true, room });
  });

  socket.on('sendMessage', ({ roomId, text } = {}, ack) => {
    const user = users.get(socket.id);
    const t = String(text || '').trim();
    if (!user || !t || t.length > 500) return ack?.({ ok: false, error: 'invalid_message' });
    const msg = { id: Date.now() + '-' + socket.id.slice(0, 5), roomId, text: t, nickname: user.nickname, level: user.level, effect: user.effect, ts: Date.now() };
    const list = history.get(roomId) || [];
    list.push(msg);
    if (list.length > MAX_HISTORY) list.splice(0, list.length - MAX_HISTORY);
    history.set(roomId, list);
    saveHistory();
    io.to(roomId).emit('message', msg);
    ack?.({ ok: true, id: msg.id });
  });

  // ---- DMs (sala privada entre dois apelidos) ----
  socket.on('startDM', ({ to } = {}, ack) => {
    const user = users.get(socket.id);
    const targetId = nickToSocket.get(String(to || '').toLowerCase());
    if (!user || !targetId) return ack?.({ ok: false, error: 'user_offline' });
    const dmId = 'dm:' + [user.nickname.toLowerCase(), String(to).toLowerCase()].sort().join('|');
    socket.join(dmId);
    io.sockets.sockets.get(targetId)?.join(dmId);
    io.to(dmId).emit('dmStarted', { dmId, with: user.nickname, members: [user.nickname, to] });
    socket.emit('history', { roomId: dmId, messages: history.get(dmId) || [] });
    ack?.({ ok: true, dmId });
  });
  socket.on('sendDM', ({ dmId, text } = {}, ack) => {
    const user = users.get(socket.id);
    const t = String(text || '').trim();
    if (!user || !t) return ack?.({ ok: false, error: 'invalid_message' });
    const msg = { id: Date.now() + '-' + socket.id.slice(0, 5), roomId: dmId, text: t, nickname: user.nickname, level: user.level, effect: user.effect, ts: Date.now() };
    const list = history.get(dmId) || [];
    list.push(msg);
    if (list.length > MAX_HISTORY) list.splice(0, list.length - MAX_HISTORY);
    history.set(dmId, list);
    saveHistory();
    io.to(dmId).emit('message', msg);
    ack?.({ ok: true, id: msg.id });
  });

  // ---- Voz (WebRTC mesh; o servidor só faz sinalização + presença) ----
  socket.on('joinVoice', ({ roomId } = {}, ack) => {
    const user = users.get(socket.id);
    if (!user) return ack?.({ ok: false, error: 'not_registered' });
    if (!voiceParticipants.has(roomId)) voiceParticipants.set(roomId, new Map());
    const peers = voiceParticipants.get(roomId);
    const existing = [...peers.keys()];
    peers.set(socket.id, { socketId: socket.id, nickname: user.nickname, level: user.level, effect: user.effect, muted: false });
    socket.join('voice:' + roomId);
    socket.emit('voiceJoined', { roomId, peers: existing.map(id => peers.get(id)).filter(Boolean) });
    socket.to('voice:' + roomId).emit('voicePeerJoined', { socketId: socket.id, nickname: user.nickname, level: user.level, effect: user.effect });
    io.to('voice:' + roomId).emit('voiceParticipants', { roomId, participants: voiceList(roomId) });
    ack?.({ ok: true });
  });
  socket.on('voiceSignal', ({ to, data } = {}) => {
    // Relay de offer/answer/ICE entre dois participantes da mesma sala de voz
    io.to(to).emit('voiceSignal', { from: socket.id, data });
  });
  socket.on('voiceMute', ({ roomId, muted } = {}) => {
    const peers = voiceParticipants.get(roomId);
    if (peers?.has(socket.id)) {
      peers.get(socket.id).muted = !!muted;
      io.to('voice:' + roomId).emit('voiceParticipants', { roomId, participants: voiceList(roomId) });
    }
  });
  socket.on('leaveVoice', ({ roomId } = {}) => leaveVoice(socket, roomId));

  socket.on('disconnect', () => {
    const user = users.get(socket.id);
    if (user) {
      nickToSocket.delete(user.nickname.toLowerCase());
      users.delete(socket.id);
      if (user.room) io.to(user.room).emit('roomMembers', { roomId: user.room, members: roomMembers(user.room) });
    }
    for (const [roomId, peers] of voiceParticipants) {
      if (peers.has(socket.id)) leaveVoice(socket, roomId);
    }
    broadcastPresence();
    console.log('[6talk] desconectado:', socket.id);
  });

  function leaveVoice(sock, roomId) {
    const peers = voiceParticipants.get(roomId);
    if (!peers?.has(sock.id)) return;
    peers.delete(sock.id);
    sock.leave('voice:' + roomId);
    sock.to('voice:' + roomId).emit('voicePeerLeft', { socketId: sock.id });
    io.to('voice:' + roomId).emit('voiceParticipants', { roomId, participants: voiceList(roomId) });
  }
});

server.listen(PORT, () => {
  console.log(`[6talk] Servidor no ar em http://localhost:${PORT}`);
  console.log('[6talk] Abra em dois navegadores/aparelhos com apelidos diferentes para testar.');
});
