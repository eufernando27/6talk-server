# 6talk — versão com servidor (tempo real)

Salas de bate-papo em texto e chamadas de voz em grupo para praticar inglês.
Nesta versão, **duas pessoas que abrem o mesmo endereço conversam de verdade**:
o que uma escreve, a outra vê na hora — e na sala de voz, uma ouve a outra.

> O que era a versão pública (estática) não fazia isso: cada visitante ficava
> sozinho. Aqui há um servidor de verdade (Node.js + Socket.IO + WebRTC).

## O que tem

- **Perfil:** apelido único, nível (iniciante / intermediário / avançado) e efeitos
  estilo MSN — purpurina, arco-íris, neon, dourado, fogo — com prévia ao vivo.
- **6 salas de texto:** Bate-papo livre, Primeiros passos, Viagens,
  Trabalho e negócios, Filmes e séries, Debate avançado — mais criação de salas.
- **Conversas particulares (DM):** clique no apelido de alguém numa sala.
- **Botão Corrigir:** corrige a frase em inglês e explica o erro no idioma
  da interface (regras para erros comuns, ex.: *I has → I have*).
- **3 salas de voz em grupo:** Conversa guiada, Clube de conversação,
  Simulação de entrevista. Áudio direto de aparelho para aparelho (WebRTC),
  com mutar/desmutar, indicador de quem está falando, lista de participantes,
  cronômetro e modo só-ouvir se o microfone for negado.
- **Tradução:** português, inglês, espanhol, francês, alemão, italiano,
  chinês e japonês, com detecção automática do idioma do navegador.
  As perguntas e falas de prática continuam em inglês (é o objetivo do site).
- **Histórico:** as mensagens ficam salvas em `data/messages.json` e
  sobrevivem a um reinício do servidor.

## Rodar no seu computador (teste local)

Precisa só do Node.js instalado (versão 18 ou mais).

```bash
cd 6talk-server
npm install
npm start
```

Abra **http://localhost:3000**.

### Como testar com outra pessoa (texto + voz)

1. **Na mesma rede Wi-Fi:** descubra o IP do seu computador
   (no Mac: `ipconfig getifaddr en0`; no Windows: `ipconfig`) e passe para
   a outra pessoa o endereço `http://SEU-IP:3000` — por exemplo,
   `http://192.168.0.10:3000`. Ela abre esse endereço no celular dela.
   > Dica: o navegador só libera o microfone em `localhost` ou em **HTTPS**.
   > Se a voz não liberar pelo IP, use o teste com dois navegadores abaixo.
2. **No mesmo computador (o jeito mais fácil de testar a voz):**
   abra o site em **dois navegadores diferentes** (ex.: Chrome e Safari)
   ou numa janela normal e numa anônima, cada um com um **apelido diferente**.
3. Os dois entram na **mesma sala de texto** (ex.: Bate-papo livre):
   o que um escrever, o outro vê na hora. Clique no apelido do outro para
   abrir uma conversa particular.
4. Os dois entram na **mesma sala de voz** (ex.: Clube de conversação),
   permitem o microfone e falam. Use **fone de ouvido** em pelo menos um
   dos lados para não dar eco. Teste mutar e sair da chamada.
5. Se o microfone for negado, dá para entrar **só para ouvir**.

### Testes automatizados

Com o servidor rodando, em outro terminal:

```bash
npm test
```

Ele prova: dois clientes conectam, apelido repetido é recusado, mensagem
de A chega a B na mesma sala, sinal de voz de A é retransmitido para B,
DM funciona e o histórico é salvo em `data/messages.json`.

## Publicar na internet (de graça)

O jeito mais simples é o **Render** (plano gratuito). Você precisa criar
uma conta no Render — nenhuma senha ou conta foi criada por aqui.

1. Suba esta pasta para um repositório no **GitHub** (ou GitLab).
2. No Render, clique em **New → Web Service** e escolha o repositório.
3. O arquivo `render.yaml` já deixa tudo configurado (Node, `npm install`,
   `npm start`, plano free). É só confirmar a criação.
4. O Render dá um endereço, tipo `https://six-talk.onrender.com`.
   É esse endereço que você manda para qualquer pessoa no mundo.
   > No plano gratuito, o servidor “dorme” sem uso e demora uns
   > 30–60 segundos para acordar no primeiro acesso. Depois fica normal.
5. Alternativa: **Railway** — mesmo processo (New Project → Deploy from
   GitHub). O `Dockerfile` também permite publicar em qualquer lugar
   que rode Docker: `docker build -t 6talk . && docker run -p 3000:3000 6talk`.

Quando o site estiver num endereço público com **HTTPS**, a voz funciona
em qualquer celular, sem truque de rede local.

## Arquivos

```
6talk-server/
├── server.js            # servidor: salas, DMs, presença, sinalização WebRTC
├── package.json
├── Dockerfile           # publicação com Docker
├── render.yaml          # publicação no Render (plano free)
├── data/messages.json   # histórico salvo (criado ao rodar)
├── public/
│   ├── index.html       # página única
│   ├── styles.css
│   └── app.js           # cliente: i18n, chat, correção, voz WebRTC
└── test/verify.js       # teste automatizado (npm test)
```

## Limites conhecidos

- O áudio é **mesh** (cada participante conecta com cada um): funciona bem
  com 2 a 6 pessoas por sala; com muita gente pode pesar.
- As mensagens ficam num arquivo JSON no servidor — suficiente para testar
  e para um grupo pequeno. Para centenas de usuários, o ideal seria um
  banco de dados (o próximo passo, se o site crescer).
- O botão Corrigir usa regras simples, não uma IA de verdade.
