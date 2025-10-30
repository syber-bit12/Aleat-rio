const audio = document.getElementById('efeitoAudio');
const playBtn = document.getElementById('playMusic');
const ciriloDiv = document.getElementById('cirilo');
let musicEnabled = false;

playBtn.addEventListener('click', () => {
  audio.play().then(() => {
    playBtn.textContent = "🎶 Som Ligado!";
    musicEnabled = true;
    playBtn.disabled = true;

   
    ciriloDiv.innerHTML = `<img src="img/foto4.jpg" alt="Cirilo feliz">`;
  }).catch(() => alert("Clique para permitir o som 🎵"));
});

function playSound() {
  if (musicEnabled) {
    audio.currentTime = 0;
    audio.play().catch(() => {});
  }
}


const hearts = document.getElementById("heart-container");
setInterval(() => {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.textContent = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 4 + Math.random() * 4 + "s";
  hearts.appendChild(heart);
  setTimeout(() => heart.remove(), 7000);
}, 400);

const tabs = document.querySelectorAll('.tab-btn');
const contents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(btn => btn.classList.remove('active'));
    tab.classList.add('active');

    contents.forEach(content => {
      content.classList.remove('active');
      if (content.id === tab.dataset.tab) content.classList.add('active');
    });
    playSound();
  });
});

const perguntasContainer = document.getElementById('perguntas-container');
const perguntas = [
  { texto: " gosto de", resposta: "George", img: "/img/foto1.jpg" },
  { texto: "dia que saímos primeira vez ex: xx/xx 😚", resposta: "28/09", img: "/img/foto2.jpg" },
  { texto: " vopcê é? ", resposta: "incrível", img: "/img/foto3.jpg" },
  { texto: "Em que mês a gente se conheceu? 🗓️", resposta: "setembro", img: "/img/foto7.jpg" },
  { texto: "O que eu mais gosto em você? 💭", resposta: "tudo", img: "/img/foto9" }
];

perguntas.forEach((q, i) => {
  const box = document.createElement("div");
  box.classList.add("pergunta-box");

  const p = document.createElement("p");
  p.textContent = `${i + 1}. ${q.texto}`;

  const input = document.createElement("input");
  input.placeholder = "Digite aqui...";

  const btn = document.createElement("button");
  btn.textContent = "Responder";

  const img = document.createElement("img");
  img.src = q.img;

  btn.addEventListener("click", () => {
    if (input.value.trim().toLowerCase() === q.resposta.toLowerCase()) {
      img.style.display = "block";
      playSound();
      btn.textContent = "💖 Acertou!";
      btn.disabled = true;
    } else {
      alert("tenta de novo!😑💔");
      playSound();
    }
  });

  box.appendChild(p);
  box.appendChild(input);
  box.appendChild(btn);
  box.appendChild(img);
  perguntasContainer.appendChild(box);
});
