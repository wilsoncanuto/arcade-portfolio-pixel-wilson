/* =====================================================
   BACKGROUND STARS
===================================================== */
const bg = document.getElementById("bgStars");
const bgCtx = bg.getContext("2d");

function resizeBG() {
  bg.width = innerWidth;
  bg.height = innerHeight;
}
resizeBG();
addEventListener("resize", resizeBG);

const bgStars = Array.from({ length: 200 }, () => ({
  x: Math.random() * bg.width,
  y: Math.random() * bg.height,
  v: Math.random() * 0.8 + 0.2,
  s: Math.random() * 2 + 1
}));

function animateBGStars() {
  bgCtx.clearRect(0, 0, bg.width, bg.height);
  bgCtx.fillStyle = "#fff";
  bgStars.forEach(star => {
    star.y += star.v;
    if (star.y > bg.height) {
      star.y = 0;
      star.x = Math.random() * bg.width;
    }
    bgCtx.fillRect(star.x, star.y, star.s, star.s);
  });
  requestAnimationFrame(animateBGStars);
}
animateBGStars();

/* =====================================================
   GAME CANVAS (LUA + CIDADE)
===================================================== */
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const gameArea = canvas.parentElement;

function resizeGame() {
  canvas.width = gameArea.clientWidth;
  canvas.height = gameArea.clientHeight;
}
resizeGame();
addEventListener("resize", resizeGame);

let moonY = 40, moonDir = 1;

const city = Array.from({ length: 32 }, (_, i) => ({
  x: i * 60,
  w: 40,
  h: 60 + Math.random() * 90,
  s: 0.3 + Math.random() * 0.5
}));

function animateGame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  moonY += 0.15 * moonDir;
  if (moonY > 55 || moonY < 30) moonDir *= -1;

  ctx.beginPath();
  ctx.arc(canvas.width - 60, moonY, 24, 0, Math.PI * 2);
  ctx.fillStyle = "#f1f1f1";
  ctx.shadowColor = "#fff";
  ctx.shadowBlur = 20;
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.fillStyle = "#1b1b2f";
  city.forEach(b => {
    ctx.fillRect(b.x, canvas.height - b.h, b.w, b.h);
    b.x -= b.s;
    if (b.x + b.w < 0) b.x = canvas.width;
  });

  requestAnimationFrame(animateGame);
}
animateGame();

/* =====================================================
   AUDIO SYSTEM (ARCADE)
===================================================== */
const sounds = {
  hover: new Audio("audio/01.mp3"),
  click: new Audio("audio/02.mp3"),
  open: new Audio("audio/03.mp3"),
  loading: new Audio("audio/04.mp3")
};

Object.values(sounds).forEach(s => s.volume = 0.5);

/* =====================================================
   PAGES (CONTEÚDO ATUAL MANTIDO)
===================================================== */
const content = document.getElementById("content");

const pages = {
  home: `<h3>Olá</h3><p>Vamos transformar ideias reais 👾</p>`,
  about: `<h3>WILSON</h3><p>Programador Júnior.</p>`,
projects: `
<h3>🚀 PROJECTS</h3>

<div class="projects-grid">

    <div class="project-card">
        <h4>🚀 SPACE SHOOTER</h4>
        <p>Jogo Arcade desenvolvido com HTML5 Canvas.</p>
        <button onclick="window.open('assist/shooter-arcade.html','_blank')">
            OPEN
        </button>
    </div>

    <div class="project-card">
        <h4>🎮 PORTFÓLIO GAMER</h4>
        <p>Portfólio futurista estilo HUD Gamer.</p>
        <button onclick="window.open('assist/portfolio-ui gamer.html','_blank')">
            OPEN
        </button>
    </div>

    <div class="project-card">
        <h4>🧩 COMPONENTES ARCADE</h4>
        <p>Biblioteca de componentes Arcade UI.</p>
        <button onclick="window.open('assist/componentes arcade.html','_blank')">
            OPEN
        </button>
    </div>

    <div class="project-card">
        <h4>✨ CANVAS FX</h4>
        <p>Efeitos de partículas e animações Canvas. top top</p>
        <button onclick="window.open('assist/canvas fx-particles.html','_blank')">
            OPEN
        </button>
    </div>

</div>
`,

contact: `
<div class="contact-card">

    <h2>📬 ENTRE EM CONTATO</h2>

    <p>

    Desenvolvedor Front-end apaixonado por tecnologia, 
    sempre em busca de novos desafios para transformar ideias 
    em soluções modernas, eficientes e intuitivas.

    </p>

    <div class="contact-info">

        <div class="contact-item">
            📧
            <a href="mailto:wcwilson215@gmail.com">
                wcwilson215@gmail.com
            </a>
        </div>

        <div class="contact-item">
            📱
            <a href="https://wa.me/5511920075447" target="_blank">
                (11) 92007-5447 - SP
            </a>
        </div>

    </div>

    <a class="whatsapp-btn"
       href="https://wa.me/5511920075447?text=Olá%20Wilson!%20Vi%20seu%20portfólio%20e%20gostaria%20de%20conversar."
       target="_blank">
        💬 Conversar pelo WhatsApp
    </a>

</div>
`,


};

function openPage(page) {
  content.innerHTML = pages[page] || "<p>Vamos Inicializar o plano do seu projeto...</p>";
  attachProjectEvents();
}

document.querySelectorAll("[data-page]").forEach(btn => {
  btn.addEventListener("mouseenter", () => sounds.hover.play());
  btn.addEventListener("click", () => {
    sounds.click.play();
    openPage(btn.dataset.page);
  });
});

/* =====================================================
   MODAL + LOADING SYSTEM
===================================================== */
const modal = document.createElement("div");
modal.className = "arcade-modal";
modal.innerHTML = `
  <div class="modal-box">
    <div class="loader">LOADING...</div>
    <div class="modal-content"></div>
    <button class="close">CLOSE</button>
  </div>
`;
document.body.appendChild(modal);

function attachProjectEvents() {
  document.querySelectorAll(".project-card button").forEach(btn => {
    btn.addEventListener("click", () => openProject(btn.dataset.project));
  });
}

function openProject(name) {
  sounds.loading.play();
  modal.classList.add("show");
  modal.querySelector(".modal-content").style.display = "none";
  modal.querySelector(".loader").style.display = "block";

  setTimeout(() => {
    sounds.open.play();
    modal.querySelector(".loader").style.display = "none";
    modal.querySelector(".modal-content").style.display = "block";
    modal.querySelector(".modal-content").innerHTML = `
      <h3>${name}</h3>
      <p>Projeto em desenvolvimento.<br>Demo em breve 🎮</p>
    `;
  }, 1500);
}

modal.querySelector(".close").onclick = () => {
  sounds.click.play();
  modal.classList.remove("show");
};

/* START */
openPage("home");


const descriptions = {

particles: `
<h3>PARTICLES CANVAS</h3>

<p><strong>Objetivo:</strong><br>
Inicializa o plano de fundo animado do projeto.</p>

<p>Responsável por criar centenas de partículas que simulam estrelas,
poeira espacial e efeitos visuais em movimento.</p>

<p><strong>Funções principais:</strong></p>

• Criação do Canvas<br>
• Geração das partículas<br>
• Movimento contínuo<br>
• RequestAnimation()<br>
• Efeito futurista do cenário
`,

engine: `
<h3>START ENGINE</h3>

<p><strong>Objetivo:</strong><br>
Liga todo o mecanismo principal do jogo.</p>

<p>Quando o botão START GAME é pressionado, o Engine inicia o loop
principal responsável por atualizar todos os elementos da tela.</p>

<p><strong>Controla:</strong></p>

• FPS<br>
• Atualização dos objetos<br>
• Física<br>
• Colisões<br>
• Renderização
`,

player: `
<h3>🕹️ PLAYER</h3>

<p><strong>Objetivo:</strong><br>
Gerencia completamente o personagem.</p>

<p>Inclui movimentação pelo teclado, posição na tela,
animações, limites do mapa e interação com inimigos.</p>

<p><strong>Funções:</strong></p>

• Movimento<br>
• Velocidade<br>
• Colisão<br>
• Vida<br>
• Animações
`,

bullets: `
<h3>💥 BULLETS</h3>

<p><strong>Objetivo:</strong><br>
Sistema responsável pelos disparos do jogador.</p>

<p>Cria novos projéteis, calcula direção, velocidade,
colisão e remove automaticamente os tiros após saírem da tela.</p>

<p><strong>Inclui:</strong></p>

• Criação dos tiros<br>
• Atualização da posição<br>
• Colisão<br>
• Remoção automática
`,

enemies: `
<h3>👾 ENEMIES</h3>

<p><strong>Objetivo:</strong><br>
Gerencia todos os inimigos do jogo.</p>

<p>Controla o surgimento dos inimigos, movimentação,
ataques, colisões e destruição.</p>

<p><strong>Recursos:</strong></p>

• Spawn automático<br>
• IA simples<br>
• Colisão<br>
• Pontuação<br>
• Explosões
`,

parallax: `
<h3>PARALLAX CITY</h3>

<p><strong>Objetivo:</strong><br>
Produz o cenário com profundidade.</p>

<p>Utiliza múltiplas camadas que se movem em velocidades diferentes,
criando um efeito de paralaxe semelhante aos jogos clássicos.</p>

<p><strong>Componentes:</strong></p>

• Lua animada<br>
• Prédios<br>
• Horizonte<br>
• Céu noturno<br>
• Sensação de profundidade
`
};

document.querySelectorAll(".flow button").forEach(btn=>{

    btn.addEventListener("click",()=>{

        document.querySelectorAll(".flow button")
            .forEach(b=>b.classList.remove("active"));

        btn.classList.add("active");

        document.getElementById("flowDescription").innerHTML =
            descriptions[btn.dataset.page];

    });

});