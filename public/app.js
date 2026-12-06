// 6talk — cliente (Socket.IO + WebRTC mesh)
const socket = io();
const $ = id => document.getElementById(id);

// ---------- i18n ----------
const I18N = {
pt:{tagline:'Pratique inglês conversando — texto e voz em grupo',create_profile:'Crie seu perfil',nickname:'Apelido',nickname_ph:'Ex.: Fernando',level:'Nível de inglês',beginner:'Iniciante',intermediate:'Intermediário',advanced:'Avançado',effect:'Efeito do apelido (estilo MSN)',fx_none:'Padrão',fx_glitter:'Purpurina',fx_rainbow:'Arco-íris',fx_neon:'Neon',fx_gold:'Dourado',fx_fire:'Fogo',profile_hint:'Seu apelido é único neste servidor.',enter:'Entrar no 6talk',home_hint:'Escolha uma sala de texto ou de voz. Todo mundo que abrir o mesmo endereço entra no mesmo servidor.',text_rooms:'Salas de bate-papo (texto)',create_room:'Criar sala nova',new_room_name:'Nome da nova sala',create:'Criar',voice_rooms:'Salas de voz em grupo',private_chats:'Conversas particulares',dm_hint:'Clique no apelido de alguém dentro de uma sala para chamar no particular.',home:'Início',type_message:'Escreva em inglês...',correct:'Corrigir',send:'Enviar',online_in_room:'Na sala:',in_call:'Na chamada:',mute:'Mutar',unmute:'Desmutar',leave_call:'Sair da chamada',footer:'servidor em tempo real · texto e voz · pratique inglês',nickname_taken:'Esse apelido já está em uso. Escolha outro.',online:'online',speaking:'falando',muted:'silenciado',listen_only:'Só ouvindo',mic_denied:'Não consegui acessar o microfone. Você entrou só para ouvir.',join_voice:'Entrar na chamada',people_in_room:'pessoas na sala',correction_title:'Correção:',use_corrected:'Usar frase corrigida',dm_with:'Conversa com',prompt_label:'Para conversar:'},
en:{tagline:'Practice English by chatting — group text and voice',create_profile:'Create your profile',nickname:'Nickname',nickname_ph:'E.g.: Fernando',level:'English level',beginner:'Beginner',intermediate:'Intermediate',advanced:'Advanced',effect:'Nickname effect (MSN style)',fx_none:'Plain',fx_glitter:'Glitter',fx_rainbow:'Rainbow',fx_neon:'Neon',fx_gold:'Gold',fx_fire:'Fire',profile_hint:'Your nickname is unique on this server.',enter:'Enter 6talk',home_hint:'Pick a text or voice room. Everyone opening the same address joins the same server.',text_rooms:'Text chat rooms',create_room:'Create a new room',new_room_name:'New room name',create:'Create',voice_rooms:'Group voice rooms',private_chats:'Private chats',dm_hint:'Click someone’s nickname inside a room to chat privately.',home:'Home',type_message:'Write in English...',correct:'Correct',send:'Send',online_in_room:'In the room:',in_call:'In the call:',mute:'Mute',unmute:'Unmute',leave_call:'Leave call',footer:'real-time server · text and voice · practice English',nickname_taken:'That nickname is already taken. Pick another.',online:'online',speaking:'speaking',muted:'muted',listen_only:'Listening only',mic_denied:'I could not access the microphone. You joined to listen only.',join_voice:'Join the call',people_in_room:'people in the room',correction_title:'Correction:',use_corrected:'Use corrected sentence',dm_with:'Chat with',prompt_label:'Talk about:'},
es:{tagline:'Practica inglés conversando — texto y voz en grupo',create_profile:'Crea tu perfil',nickname:'Apodo',nickname_ph:'Ej.: Fernando',level:'Nivel de inglés',beginner:'Principiante',intermediate:'Intermedio',advanced:'Avanzado',effect:'Efecto del apodo (estilo MSN)',fx_none:'Normal',fx_glitter:'Brillo',fx_rainbow:'Arcoíris',fx_neon:'Neón',fx_gold:'Dorado',fx_fire:'Fuego',profile_hint:'Tu apodo es único en este servidor.',enter:'Entrar a 6talk',home_hint:'Elige una sala de texto o de voz. Todos los que abran la misma dirección entran al mismo servidor.',text_rooms:'Salas de chat (texto)',create_room:'Crear sala nueva',new_room_name:'Nombre de la sala',create:'Crear',voice_rooms:'Salas de voz en grupo',private_chats:'Chats privados',dm_hint:'Haz clic en el apodo de alguien dentro de una sala para hablar en privado.',home:'Inicio',type_message:'Escribe en inglés...',correct:'Corregir',send:'Enviar',online_in_room:'En la sala:',in_call:'En la llamada:',mute:'Silenciar',unmute:'Activar sonido',leave_call:'Salir de la llamada',footer:'servidor en tiempo real · texto y voz · practica inglés',nickname_taken:'Ese apodo ya está en uso. Elige otro.',online:'en línea',speaking:'hablando',muted:'silenciado',listen_only:'Solo escuchando',mic_denied:'No pude acceder al micrófono. Entraste solo para escuchar.',join_voice:'Unirse a la llamada',people_in_room:'personas en la sala',correction_title:'Corrección:',use_corrected:'Usar frase corregida',dm_with:'Chat con',prompt_label:'Hablen de:'},
fr:{tagline:'Pratiquez l’anglais en discutant — texte et voix en groupe',create_profile:'Créez votre profil',nickname:'Pseudo',nickname_ph:'Ex. : Fernando',level:'Niveau d’anglais',beginner:'Débutant',intermediate:'Intermédiaire',advanced:'Avancé',effect:'Effet du pseudo (style MSN)',fx_none:'Normal',fx_glitter:'Paillettes',fx_rainbow:'Arc-en-ciel',fx_neon:'Néon',fx_gold:'Doré',fx_fire:'Feu',profile_hint:'Votre pseudo est unique sur ce serveur.',enter:'Entrer dans 6talk',home_hint:'Choisissez une salle de texte ou de voix. Tous ceux qui ouvrent la même adresse rejoignent le même serveur.',text_rooms:'Salons de discussion (texte)',create_room:'Créer un salon',new_room_name:'Nom du salon',create:'Créer',voice_rooms:'Salons vocaux de groupe',private_chats:'Discussions privées',dm_hint:'Cliquez sur le pseudo de quelqu’un dans un salon pour discuter en privé.',home:'Accueil',type_message:'Écrivez en anglais...',correct:'Corriger',send:'Envoyer',online_in_room:'Dans le salon :',in_call:'Dans l’appel :',mute:'Couper le micro',unmute:'Réactiver le micro',leave_call:'Quitter l’appel',footer:'serveur temps réel · texte et voix · pratiquez l’anglais',nickname_taken:'Ce pseudo est déjà pris. Choisissez-en un autre.',online:'en ligne',speaking:'parle',muted:'muet',listen_only:'Écoute seulement',mic_denied:'Impossible d’accéder au micro. Vous écoutez seulement.',join_voice:'Rejoindre l’appel',people_in_room:'personnes dans le salon',correction_title:'Correction :',use_corrected:'Utiliser la phrase corrigée',dm_with:'Discussion avec',prompt_label:'Parlez de :'},
de:{tagline:'Englisch üben im Gespräch — Gruppen-Text und -Sprache',create_profile:'Profil erstellen',nickname:'Spitzname',nickname_ph:'Z. B.: Fernando',level:'Englischniveau',beginner:'Anfänger',intermediate:'Mittelstufe',advanced:'Fortgeschritten',effect:'Spitznamen-Effekt (MSN-Stil)',fx_none:'Normal',fx_glitter:'Glitzer',fx_rainbow:'Regenbogen',fx_neon:'Neon',fx_gold:'Gold',fx_fire:'Feuer',profile_hint:'Ihr Spitzname ist auf diesem Server einzigartig.',enter:'6talk betreten',home_hint:'Wählen Sie einen Text- oder Sprachraum. Alle, die dieselbe Adresse öffnen, kommen auf denselben Server.',text_rooms:'Text-Chaträume',create_room:'Neuen Raum erstellen',new_room_name:'Name des neuen Raums',create:'Erstellen',voice_rooms:'Gruppen-Sprachräume',private_chats:'Private Chats',dm_hint:'Klicken Sie in einem Raum auf einen Spitznamen, um privat zu chatten.',home:'Start',type_message:'Auf Englisch schreiben...',correct:'Korrigieren',send:'Senden',online_in_room:'Im Raum:',in_call:'Im Anruf:',mute:'Stumm',unmute:'Mikro an',leave_call:'Anruf verlassen',footer:'Echtzeit-Server · Text und Sprache · Englisch üben',nickname_taken:'Dieser Spitzname ist bereits vergeben.',online:'online',speaking:'spricht',muted:'stumm',listen_only:'Nur Zuhören',mic_denied:'Kein Zugriff auf das Mikrofon. Sie hören nur zu.',join_voice:'Anruf beitreten',people_in_room:'Personen im Raum',correction_title:'Korrektur:',use_corrected:'Korrigierten Satz übernehmen',dm_with:'Chat mit',prompt_label:'Sprecht über:'},
it:{tagline:'Pratica l’inglese conversando — testo e voce di gruppo',create_profile:'Crea il tuo profilo',nickname:'Soprannome',nickname_ph:'Es.: Fernando',level:'Livello di inglese',beginner:'Principiante',intermediate:'Intermedio',advanced:'Avanzato',effect:'Effetto del soprannome (stile MSN)',fx_none:'Normale',fx_glitter:'Glitter',fx_rainbow:'Arcobaleno',fx_neon:'Neon',fx_gold:'Oro',fx_fire:'Fuoco',profile_hint:'Il tuo soprannome è unico su questo server.',enter:'Entra in 6talk',home_hint:'Scegli una stanza di testo o di voce. Chiunque apra lo stesso indirizzo entra nello stesso server.',text_rooms:'Stanze di chat (testo)',create_room:'Crea una stanza',new_room_name:'Nome della stanza',create:'Crea',voice_rooms:'Stanze vocali di gruppo',private_chats:'Chat private',dm_hint:'Clicca il soprannome di qualcuno in una stanza per parlare in privato.',home:'Home',type_message:'Scrivi in inglese...',correct:'Correggi',send:'Invia',online_in_room:'Nella stanza:',in_call:'In chiamata:',mute:'Silenzia',unmute:'Riattiva',leave_call:'Esci dalla chiamata',footer:'server in tempo reale · testo e voce · pratica l’inglese',nickname_taken:'Questo soprannome è già in uso. Scegline un altro.',online:'online',speaking:'sta parlando',muted:'silenzioso',listen_only:'Solo ascolto',mic_denied:'Non riesco ad accedere al microfono. Sei entrato solo per ascoltare.',join_voice:'Entra in chiamata',people_in_room:'persone nella stanza',correction_title:'Correzione:',use_corrected:'Usa la frase corretta',dm_with:'Chat con',prompt_label:'Parlate di:'},
zh:{tagline:'通过聊天练习英语——群组文字与语音',create_profile:'创建你的资料',nickname:'昵称',nickname_ph:'例如：Fernando',level:'英语水平',beginner:'初级',intermediate:'中级',advanced:'高级',effect:'昵称特效（MSN风格）',fx_none:'普通',fx_glitter:'闪粉',fx_rainbow:'彩虹',fx_neon:'霓虹',fx_gold:'金色',fx_fire:'火焰',profile_hint:'你的昵称在这台服务器上是唯一的。',enter:'进入 6talk',home_hint:'选择文字或语音房间。打开同一地址的人都会进入同一服务器。',text_rooms:'文字聊天室',create_room:'创建新房间',new_room_name:'新房间名称',create:'创建',voice_rooms:'群组语音房间',private_chats:'私聊',dm_hint:'点击房间内某人的昵称即可私聊。',home:'首页',type_message:'用英语写...',correct:'纠正',send:'发送',online_in_room:'房间内：',in_call:'通话中：',mute:'静音',unmute:'取消静音',leave_call:'离开通话',footer:'实时服务器 · 文字与语音 · 练习英语',nickname_taken:'该昵称已被使用，请换一个。',online:'在线',speaking:'正在说话',muted:'已静音',listen_only:'仅收听',mic_denied:'无法访问麦克风，你已进入仅收听模式。',join_voice:'加入通话',people_in_room:'人在房间内',correction_title:'纠正：',use_corrected:'使用纠正后的句子',dm_with:'与……聊天',prompt_label:'聊聊：'},
ja:{tagline:'チャットで英語を練習 — グループのテキストと音声',create_profile:'プロフィールを作成',nickname:'ニックネーム',nickname_ph:'例：Fernando',level:'英語レベル',beginner:'初級',intermediate:'中級',advanced:'上級',effect:'ニックネーム効果（MSN風）',fx_none:'標準',fx_glitter:'キラキラ',fx_rainbow:'虹',fx_neon:'ネオン',fx_gold:'ゴールド',fx_fire:'炎',profile_hint:'ニックネームはこのサーバーで一意です。',enter:'6talkに入る',home_hint:'テキストルームか音声ルームを選んでください。同じアドレスを開いた全員が同じサーバーに入ります。',text_rooms:'テキストチャットルーム',create_room:'新しいルームを作成',new_room_name:'新しいルーム名',create:'作成',voice_rooms:'グループ音声ルーム',private_chats:'プライベートチャット',dm_hint:'ルーム内で誰かのニックネームをクリックすると個別チャットができます。',home:'ホーム',type_message:'英語で書いて...',correct:'添削',send:'送信',online_in_room:'ルーム内：',in_call:'通話中：',mute:'ミュート',unmute:'ミュート解除',leave_call:'通話を出る',footer:'リアルタイムサーバー · テキストと音声 · 英語を練習',nickname_taken:'そのニックネームは使用中です。別のものにしてください。',online:'オンライン',speaking:'話し中',muted:'ミュート中',listen_only:'聞くだけ',mic_denied:'マイクにアクセスできませんでした。聞くだけで参加します。',join_voice:'通話に参加',people_in_room:'人がルームにいます',correction_title:'添削：',use_corrected:'修正文を使う',dm_with:'とのチャット',prompt_label:'話すテーマ：'},
};
const ROOM_META = {
livre:{en:['Free chat','Talk about anything, in English.'],pt:['Bate-papo livre','Converse sobre qualquer coisa, em inglês.'],es:['Chat libre','Habla de lo que quieras, en inglés.'],fr:['Discussion libre','Parlez de tout, en anglais.'],de:['Freier Chat','Sprechen Sie über alles, auf Englisch.'],it:['Chat libera','Parla di tutto, in inglese.'],zh:['自由聊天','用英语聊任何话题。'],ja:['フリーチャット','何でも英語で話しましょう。']},
'primeiros-passos':{en:['First steps','Introduce yourself: name, city, hobbies.'],pt:['Primeiros passos','Apresente-se: nome, cidade, hobbies.'],es:['Primeros pasos','Preséntate: nombre, ciudad, aficiones.'],fr:['Premiers pas','Présentez-vous : nom, ville, loisirs.'],de:['Erste Schritte','Stellen Sie sich vor: Name, Stadt, Hobbys.'],it:['Primi passi','Presentati: nome, città, hobby.'],zh:['第一步','自我介绍：姓名、城市、爱好。'],ja:['はじめの一歩','自己紹介：名前、都市、趣味。']},
viagens:{en:['Travel','Where do you want to travel? What to pack?'],pt:['Viagens','Para onde você quer viajar? O que levar?'],es:['Viajes','¿Adónde quieres viajar? ¿Qué llevar?'],fr:['Voyages','Où voulez-vous voyager ? Que faut-il emporter ?'],de:['Reisen','Wohin möchten Sie reisen? Was einpacken?'],it:['Viaggi','Dove vuoi viaggiare? Cosa mettere in valigia?'],zh:['旅行','你想去哪里旅行？带什么？'],ja:['旅行','どこに旅行したいですか？何を持っていきますか？']},
trabalho:{en:['Work & business','Talk about your job and meetings in English.'],pt:['Trabalho e negócios','Fale do seu trabalho e de reuniões em inglês.'],es:['Trabajo y negocios','Habla de tu trabajo y de reuniones en inglés.'],fr:['Travail et affaires','Parlez de votre travail et des réunions en anglais.'],de:['Arbeit & Business','Sprechen Sie über Job und Meetings auf Englisch.'],it:['Lavoro e affari','Parla del tuo lavoro e delle riunioni in inglese.'],zh:['工作与商务','用英语谈谈你的工作和会议。'],ja:['仕事とビジネス','仕事や会議について英語で話しましょう。']},
filmes:{en:['Movies & series','What are you watching? Recommend something!'],pt:['Filmes e séries','O que você está assistindo? Recomende algo!'],es:['Cine y series','¿Qué estás viendo? ¡Recomienda algo!'],fr:['Films et séries','Que regardez-vous ? Recommandez quelque chose !'],de:['Filme & Serien','Was schauen Sie gerade? Empfehlen Sie etwas!'],it:['Film e serie','Cosa stai guardando? Consiglia qualcosa!'],zh:['电影与剧集','你在看什么？推荐一下！'],ja:['映画とドラマ','何を見ていますか？おすすめを教えてください！']},
debate:{en:['Advanced debate','Argue for or against: “AI will replace teachers.”'],pt:['Debate avançado','Defenda ou critique: “A IA vai substituir os professores.”'],es:['Debate avanzado','Defiende o critica: «La IA sustituirá a los profesores».'],fr:['Débat avancé','Défendez ou critiquez : « L’IA remplacera les enseignants. »'],de:['Debatte für Fortgeschrittene','Dafür oder dagegen: „KI wird Lehrer ersetzen.“'],it:['Dibattito avanzato','Difendi o critica: «L’IA sostituirà gli insegnanti».'],zh:['高级辩论','支持或反对：“人工智能将取代教师。”'],ja:['上級ディベート','賛成か反対か：「AIは教師に取って代わる」']},
'voz-guiada':{en:['Guided conversation','A guided topic, one question at a time.'],pt:['Conversa guiada','Um tema guiado, uma pergunta por vez.'],es:['Conversación guiada','Un tema guiado, una pregunta a la vez.'],fr:['Conversation guidée','Un sujet guidé, une question à la fois.'],de:['Geführtes Gespräch','Ein Thema, eine Frage nach der anderen.'],it:['Conversazione guidata','Un tema guidato, una domanda alla volta.'],zh:['引导对话','一个引导话题，一次一个问题。'],ja:['ガイド付き会話','ガイド付きのテーマで、一問ずつ。']},
'voz-clube':{en:['Conversation club','Free speaking practice, everyone takes turns.'],pt:['Clube de conversação','Prática livre de fala, todos se revezam.'],es:['Club de conversación','Práctica libre de habla, por turnos.'],fr:['Club de conversation','Pratique libre de l’oral, à tour de rôle.'],de:['Gesprächsclub','Freies Sprechen, alle kommen dran.'],it:['Club di conversazione','Pratica libera di conversazione, a turno.'],zh:['口语俱乐部','自由口语练习，轮流发言。'],ja:['会話クラブ','自由なスピーキング練習、順番に話します。']},
'voz-entrevista':{en:['Job interview simulation','Practice answering interview questions in English.'],pt:['Simulação de entrevista','Treine responder perguntas de entrevista em inglês.'],es:['Simulación de entrevista','Practica responder preguntas de entrevista en inglés.'],fr:['Simulation d’entretien','Entraînez-vous à répondre aux questions d’entretien en anglais.'],de:['Bewerbungsgespräch-Simulation','Üben Sie Interviewfragen auf Englisch.'],it:['Simulazione di colloquio','Allenati a rispondere alle domande di colloquio in inglese.'],zh:['面试模拟','练习用英语回答面试问题。'],ja:['面接シミュレーション','面接の質問に英語で答える練習をしましょう。']},
};
const PROMPTS = {livre:'What did you do today?', 'primeiros-passos':'Hello! My name is… I live in… I like…', viagens:'If you could travel anywhere tomorrow, where would you go?', trabalho:'Describe your job in three sentences.', filmes:'What is the last movie or series you watched?', debate:'Do you agree? “Learning English is easier with friends.” Why?'};
const VOICE_PROMPTS = {'voz-guiada':'Guided topic: “My perfect weekend.” — What would you do?', 'voz-clube':'Free talk: introduce yourself and ask one question to the group.', 'voz-entrevista':'Interview question: “Tell me about yourself.” Answer in 30 seconds.'};

// ---------- Estado ----------
let lang = localStorage.getItem('6talk-lang') || (navigator.language || 'pt').slice(0, 2);
if (!I18N[lang]) lang = 'en';
let me = JSON.parse(localStorage.getItem('6talk-profile') || 'null');
let effect = me?.effect || 'none';
let textRooms = [], voiceRooms = [];
let currentRoom = null, currentDM = null, currentVoice = null;
let onlineCount = 0, dms = {};
const t = k => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
const roomName = id => { const m = ROOM_META[id]; return m ? (m[lang] || m.en)[0] : id; };
const roomDesc = id => { const m = ROOM_META[id]; return m ? (m[lang] || m.en)[1] : ''; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// ---------- i18n ----------
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $('langSelect').value = lang;
  renderHome(); if (currentRoom) renderChatHeader(); if (currentVoice) renderVoiceHeader();
}
$('langSelect').addEventListener('change', e => { lang = e.target.value; localStorage.setItem('6talk-lang', lang); applyLang(); });

// ---------- Perfil ----------
function updatePreview() {
  const nick = $('nickInput').value.trim() || '6talk';
  const p = $('nickPreview'); p.textContent = nick; p.className = 'preview fx-' + effect;
  document.querySelectorAll('#effectBtns button').forEach(b => b.classList.toggle('sel', b.dataset.fx === effect));
}
$('nickInput').addEventListener('input', updatePreview);
$('effectBtns').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; effect = b.dataset.fx; updatePreview(); });
$('enterBtn').addEventListener('click', () => {
  const nickname = $('nickInput').value.trim();
  if (nickname.length < 2) { $('profileError').textContent = t('nickname') + ' (2+)'; return; }
  socket.emit('register', { nickname, level: $('levelSelect').value, effect }, res => {
    if (!res.ok) { $('profileError').textContent = res.error === 'nickname_taken' ? t('nickname_taken') : t('nickname_taken'); return; }
    me = res.user; localStorage.setItem('6talk-profile', JSON.stringify(me));
    show('homeView'); renderHome();
  });
});

// ---------- Navegação ----------
function show(id) { ['profileView','homeView','chatView','voiceView'].forEach(v => $(v).classList.toggle('hidden', v !== id)); }
function renderHome() {
  if (!me) return;
  const h = $('helloName'); h.textContent = me.nickname; h.className = 'fx-' + me.effect;
  $('onlineBadge').textContent = onlineCount + ' ' + t('online');
  $('textRooms').innerHTML = textRooms.map(r => `<div class="room" data-room="${r.id}"><div class="rname">${esc(r.custom ? r.name : roomName(r.id))}</div><div class="rdesc">${esc(r.custom ? '' : roomDesc(r.id))}</div><span class="badge lvl">${esc(r.level || 'all')}</span></div>`).join('');
  $('voiceRooms').innerHTML = voiceRooms.map(r => `<div class="room" data-voice="${r.id}"><div class="rname">🎙️ ${esc(roomName(r.id))}</div><div class="rdesc">${esc(roomDesc(r.id))}</div><button data-voice="${r.id}">${t('join_voice')}</button></div>`).join('');
  $('dmList').innerHTML = Object.keys(dms).length ? Object.keys(dms).map(n => `<div class="room" data-dm="${esc(n)}"><div class="rname">💬 ${esc(n)}</div></div>`).join('') : `<p class="hint">${t('dm_hint')}</p>`;
  document.querySelectorAll('[data-room]').forEach(el => el.addEventListener('click', () => openRoom(el.dataset.room)));
  document.querySelectorAll('[data-voice]').forEach(el => el.addEventListener('click', () => openVoice(el.dataset.voice)));
  document.querySelectorAll('[data-dm]').forEach(el => el.addEventListener('click', () => openDM(el.dataset.dm)));
}
$('createRoomBtn').addEventListener('click', () => {
  const name = $('newRoomName').value.trim(); if (!name) return;
  socket.emit('createRoom', { name }, res => { if (res?.ok) { $('newRoomName').value = ''; openRoom(res.room.id); } });
});
$('backHome1').addEventListener('click', () => { currentRoom = null; currentDM = null; show('homeView'); });
$('backHome2').addEventListener('click', () => leaveVoice());

// ---------- Chat de texto ----------
function openRoom(roomId) {
  currentRoom = roomId; currentDM = null;
  socket.emit('joinRoom', { roomId });
  renderChatHeader(); $('messages').innerHTML = ''; show('chatView');
}
function renderChatHeader() {
  const name = currentDM ? t('dm_with') + ' ' + currentDM : roomName(currentRoom);
  $('chatTitle').textContent = name;
  $('chatPrompt').textContent = t('prompt_label') + ' ' + (PROMPTS[currentRoom] || 'Talk in English!');
}
function addMessage(m) {
  const box = $('messages');
  const div = document.createElement('div');
  div.className = 'msg' + (m.nickname === me?.nickname ? ' mine' : '');
  div.innerHTML = `<div class="who"><span class="fx-${esc(m.effect || 'none')}" data-dm-user="${esc(m.nickname)}" style="cursor:pointer">${esc(m.nickname)}</span><span class="time">${new Date(m.ts).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}</span></div><div>${esc(m.text)}</div>`;
  box.appendChild(div); box.scrollTop = box.scrollHeight;
  div.querySelector('[data-dm-user]').addEventListener('click', () => { if (m.nickname !== me.nickname) openDM(m.nickname); });
}
function sendText() {
  const text = $('msgInput').value.trim(); if (!text) return;
  if (currentDM) socket.emit('sendDM', { dmId: currentDM.dmId, text });
  else socket.emit('sendMessage', { roomId: currentRoom, text });
  $('msgInput').value = ''; $('correctionBox').innerHTML = '';
}
$('sendBtn').addEventListener('click', sendText);
$('msgInput').addEventListener('keydown', e => { if (e.key === 'Enter') sendText(); });
function openDM(nick) {
  socket.emit('startDM', { to: nick }, res => {
    if (!res?.ok) return;
    currentDM = { with: nick, dmId: res.dmId }; currentRoom = res.dmId;
    dms[nick] = res.dmId; renderHome();
    renderChatHeader(); $('messages').innerHTML = ''; show('chatView');
  });
}

// ---------- Correção (regras simples, explicação no idioma da interface) ----------
const CORRECTIONS = [
  { re: /\bi has\b/gi, fix: 'I have', why: { pt:'“has” é para he/she/it. Com “I”, use “have”.', en:'“has” is for he/she/it. With “I”, use “have”.', es:'“has” es para he/she/it. Con “I”, usa “have”.', fr:'« has » est pour he/she/it. Avec « I », utilisez « have ».', de:'„has“ gilt für he/she/it. Mit „I“ heißt es „have“.', it:'“has” è per he/she/it. Con “I” si usa “have”.', zh:'“has”用于he/she/it。与“I”连用时用“have”。', ja:'「has」はhe/she/it用です。「I」には「have」を使います。' } },
  { re: /\bi is\b/gi, fix: 'I am', why: { pt:'Com “I”, use “am”, não “is”.', en:'With “I”, use “am”, not “is”.', es:'Con “I”, usa “am”, no “is”.', fr:'Avec « I », utilisez « am », pas « is ».', de:'Mit „I“ heißt es „am“, nicht „is“.', it:'Con “I” si usa “am”, non “is”.', zh:'与“I”连用时用“am”，不是“is”。', ja:'「I」には「am」を使い、「is」ではありません。' } },
  { re: /\bi\b/g, fix: 'I', why: { pt:'O pronome “I” (eu) é sempre maiúsculo em inglês.', en:'The pronoun “I” is always capitalised in English.', es:'El pronombre “I” siempre va en mayúscula en inglés.', fr:'Le pronom « I » est toujours en majuscule en anglais.', de:'Das Pronomen „I“ wird im Englischen immer großgeschrieben.', it:'Il pronome “I” in inglese è sempre maiuscolo.', zh:'英语中代词“I”永远大写。', ja:'英語では代名詞「I」は常に大文字です。' } },
  { re: /\bdont\b/gi, fix: "don't", why: { pt:'“don’t” leva apóstrofo.', en:'“don’t” needs an apostrophe.', es:'“don’t” lleva apóstrofo.', fr:'« don’t » prend une apostrophe.', de:'„don’t“ braucht einen Apostroph.', it:'“don’t” vuole l’apostrofo.', zh:'“don’t”需要撇号。', ja:'「don’t」にはアポストロフィが必要です。' } },
  { re: /\bi want learn\b/gi, fix: 'I want to learn', why: { pt:'Depois de “want”, use “to” + verbo.', en:'After “want”, use “to” + verb.', es:'Después de “want”, usa “to” + verbo.', fr:'Après « want », utilisez « to » + verbe.', de:'Nach „want“ folgt „to“ + Verb.', it:'Dopo “want” si usa “to” + verbo.', zh:'“want”后面用“to”加动词。', ja:'「want」の後は「to」＋動詞です。' } },
];
$('correctBtn').addEventListener('click', () => {
  const text = $('msgInput').value.trim(); if (!text) return;
  let fixed = text, notes = [];
  for (const c of CORRECTIONS) {
    if (c.re.test(fixed)) { fixed = fixed.replace(c.re, c.fix); notes.push((c.why[lang] || c.why.en)); c.re.lastIndex = 0; }
  }
  fixed = fixed.charAt(0).toUpperCase() + fixed.slice(1);
  $('correctionBox').innerHTML = `<div class="correction"><b>${t('correction_title')}</b> ${esc(fixed)}${notes.length ? '<br>• ' + notes.map(esc).join('<br>• ') : ''}<br><button id="useFixed">${t('use_corrected')}</button></div>`;
  $('useFixed').addEventListener('click', () => { $('msgInput').value = fixed; $('msgInput').focus(); });
});

// ---------- Socket: salas, mensagens, presença ----------
socket.on('rooms', d => { textRooms = d.text; voiceRooms = d.voice; renderHome(); });
socket.on('history', ({ roomId, messages }) => { if (roomId === currentRoom) { $('messages').innerHTML = ''; messages.forEach(addMessage); } });
socket.on('message', m => { if (m.roomId === currentRoom) addMessage(m); });
socket.on('roomMembers', ({ roomId, members }) => { if (roomId === currentRoom) $('roomMembers').textContent = members.map(m => m.nickname).join(', ') || '—'; });
socket.on('presence', ({ count }) => { onlineCount = count; if (me) renderHome(); });
socket.on('dmStarted', ({ dmId, with: who }) => { dms[who] = dmId; });

// ---------- Voz (WebRTC mesh via Socket.IO) ----------
let localStream = null, listenOnly = false, muted = false;
let peers = new Map(); // socketId -> { pc, audio, analyser, nickname, level, effect }
let voiceParts = [], callStart = null, callTimerInt = null, speakingInt = null;

function renderVoiceHeader() {
  $('voiceTitle').textContent = '🎙️ ' + roomName(currentVoice);
  $('voicePrompt').textContent = t('prompt_label') + ' ' + (VOICE_PROMPTS[currentVoice] || '');
}
async function openVoice(roomId) {
  currentVoice = roomId; renderVoiceHeader(); show('voiceView');
  $('voiceStatus').textContent = '…';
  try {
    localStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    listenOnly = false;
  } catch (e) {
    localStream = null; listenOnly = true;
    $('voiceStatus').textContent = t('mic_denied');
  }
  $('muteBtn').textContent = t('mute'); muted = false;
  socket.emit('joinVoice', { roomId }, res => {
    if (!res?.ok) { $('voiceStatus').textContent = 'Error: ' + res?.error; return; }
    callStart = Date.now();
    callTimerInt = setInterval(() => {
      const s = Math.floor((Date.now() - callStart) / 1000);
      $('callTimer').textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
    }, 1000);
    if (!listenOnly) startSpeakingDetection();
  });
}
function makePeer(remoteId, initiator) {
  const pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
  if (localStream) localStream.getTracks().forEach(tr => pc.addTrack(tr, localStream));
  pc.onicecandidate = e => { if (e.candidate) socket.emit('voiceSignal', { to: remoteId, data: { type: 'candidate', candidate: e.candidate } }); };
  const audio = new Audio(); audio.autoplay = true; audio.playsInline = true;
  const entry = { pc, audio, nickname: '?', level: '', effect: 'none' };
  peers.set(remoteId, entry);
  pc.ontrack = e => {
    audio.srcObject = e.streams[0];
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const src = ctx.createMediaStreamSource(e.streams[0]);
    const an = ctx.createAnalyser(); an.fftSize = 512; src.connect(an);
    entry.analyser = an; entry.data = new Uint8Array(an.frequencyBinCount);
  };
  if (initiator) pc.createOffer().then(o => pc.setLocalDescription(o)).then(() => socket.emit('voiceSignal', { to: remoteId, data: { type: 'offer', sdp: pc.localDescription } }));
  return entry;
}
socket.on('voiceJoined', ({ peers: existing }) => {
  existing.forEach(p => { const e = makePeer(p.socketId, true); e.nickname = p.nickname; e.level = p.level; e.effect = p.effect; });
  $('voiceStatus').textContent = listenOnly ? t('listen_only') : '';
  renderParticipants();
});
socket.on('voicePeerJoined', p => { const e = makePeer(p.socketId, false); e.nickname = p.nickname; e.level = p.level; e.effect = p.effect; renderParticipants(); });
socket.on('voiceSignal', async ({ from, data }) => {
  let e = peers.get(from);
  if (!e) { e = makePeer(from, false); }
  try {
    if (data.type === 'offer') { await e.pc.setRemoteDescription(new RTCSessionDescription(data.sdp)); const a = await e.pc.createAnswer(); await e.pc.setLocalDescription(a); socket.emit('voiceSignal', { to: from, data: { type: 'answer', sdp: e.pc.localDescription } }); }
    else if (data.type === 'answer') { await e.pc.setRemoteDescription(new RTCSessionDescription(data.sdp)); }
    else if (data.type === 'candidate') { await e.pc.addIceCandidate(new RTCIceCandidate(data.candidate)); }
  } catch (err) { console.warn('voice signal error', err); }
});
socket.on('voicePeerLeft', ({ socketId }) => { const e = peers.get(socketId); if (e) { e.pc.close(); peers.delete(socketId); } renderParticipants(); });
socket.on('voiceParticipants', ({ roomId, participants }) => {
  if (roomId !== currentVoice) return;
  voiceParts = participants;
  participants.forEach(p => { const e = peers.get(p.socketId); if (e) { e.nickname = p.nickname; e.muted = p.muted; } });
  renderParticipants();
});
function renderParticipants() {
  const box = $('participants');
  const all = [{ nickname: me.nickname, level: me.level, effect: me.effect, muted, self: true, speaking: isSpeakingLocal() }, ...voiceParts.filter(p => p.socketId !== socket.id).map(p => ({ ...p, speaking: isSpeakingPeer(p.socketId) }))];
  box.innerHTML = all.map(p => `<div class="participant ${p.speaking ? 'speaking' : ''}"><div class="avatar">${esc((p.nickname || '?')[0].toUpperCase())}</div><div><div class="fx-${esc(p.effect || 'none')}" style="font-weight:700">${esc(p.nickname)}</div><div style="font-size:12px;color:#94a3b8">${esc(p.level || '')}</div></div><span class="st">${p.speaking ? '🟢 ' + t('speaking') : p.muted ? '🔇 ' + t('muted') : p.self && listenOnly ? '👂 ' + t('listen_only') : ''}</span></div>`).join('');
}
let localAnalyser = null, localData = null;
function startSpeakingDetection() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const src = ctx.createMediaStreamSource(localStream);
    localAnalyser = ctx.createAnalyser(); localAnalyser.fftSize = 512; src.connect(localAnalyser);
    localData = new Uint8Array(localAnalyser.frequencyBinCount);
  } catch (e) { /* sem medidor, sem problema */ }
  speakingInt = setInterval(renderParticipants, 800);
}
function volume(an, data) { if (!an) return 0; an.getByteFrequencyData(data); return data.reduce((a, b) => a + b, 0) / data.length; }
function isSpeakingLocal() { return !muted && volume(localAnalyser, localData) > 12; }
function isSpeakingPeer(id) { const e = peers.get(id); return e ? volume(e.analyser, e.data) > 12 : false; }
$('muteBtn').addEventListener('click', () => {
  if (!localStream) return;
  muted = !muted;
  localStream.getAudioTracks().forEach(tr => { tr.enabled = !muted; });
  $('muteBtn').textContent = muted ? t('unmute') : t('mute');
  socket.emit('voiceMute', { roomId: currentVoice, muted });
  renderParticipants();
});
function leaveVoice() {
  if (currentVoice) socket.emit('leaveVoice', { roomId: currentVoice });
  peers.forEach(e => e.pc.close()); peers.clear();
  if (localStream) { localStream.getTracks().forEach(tr => tr.stop()); localStream = null; }
  clearInterval(callTimerInt); clearInterval(speakingInt);
  currentVoice = null; show('homeView');
}
$('leaveVoiceBtn').addEventListener('click', leaveVoice);

// ---------- Init ----------
if (me) { $('nickInput').value = me.nickname; $('levelSelect').value = me.level; effect = me.effect || 'none'; }
updatePreview();
applyLang();
// Se já tinha perfil salvo, entra direto (o servidor valida o apelido de novo)
if (me) {
  socket.on('connect', () => {
    socket.emit('register', { nickname: me.nickname, level: me.level, effect: me.effect }, res => {
      if (res?.ok) { me = res.user; show('homeView'); renderHome(); }
      else { localStorage.removeItem('6talk-profile'); me = null; show('profileView'); }
    });
  });
}
