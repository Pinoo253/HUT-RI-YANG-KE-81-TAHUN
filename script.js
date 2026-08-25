const timelineData = {
  1945: { title: "Sebuah janji untuk merdeka", text: "Pada 17 Agustus 1945, Proklamasi dibacakan. Sebuah bangsa memilih untuk berdiri dengan kakinya sendiri dan menulis masa depannya sendiri." },
  1960: { title: "Membangun dari banyak arah", text: "Dekade-dekade penuh perubahan membentuk fondasi Indonesia modern: pendidikan, infrastruktur, seni, dan semangat persatuan terus tumbuh." },
  2000: { title: "Demokrasi yang terus belajar", text: "Memasuki milenium baru, Indonesia menemukan ritme baru. Teknologi membuka percakapan, kreativitas menembus batas, dan suara warga makin berarti." },
  2026: { title: "Indonesia tumbuh bersama", text: "Di usia 81, kita melanjutkan estafet dengan cara hari ini: kolaborasi, kepedulian pada lingkungan, dan keberanian membuat perubahan." }
};
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

function renderTimeline(key = "1945") {
  const d = timelineData[key];
  $("#timelineContent").innerHTML = `<div class="year">${key}</div><div><h3>${d.title}</h3><p>${d.text}</p><a class="underlined" href="#rayakan">Lanjutkan cerita <span>→</span></a></div>`;
}
renderTimeline();
$$(".timeline-tabs button").forEach((b) => b.addEventListener("click", () => {
  $$(".timeline-tabs button").forEach((x) => x.classList.remove("active"));
  b.classList.add("active");
  renderTimeline(b.dataset.tab);
}));

$$(".filter-row button").forEach((b) => b.addEventListener("click", () => {
  $$(".filter-row button").forEach((x) => x.classList.remove("active"));
  b.classList.add("active");
  const filter = b.dataset.filter;
  $$(".photo-card").forEach((card) => card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter));
}));

const photoModal = $("#photoModal");
$$(".photo-card").forEach((card) => card.addEventListener("click", () => {
  $("#modalImage").src = card.querySelector("img").src;
  $("#modalImage").alt = card.querySelector("img").alt;
  $("#modalTag").textContent = card.dataset.category.toUpperCase();
  $("#modalTitle").textContent = card.dataset.title;
  $("#modalCaption").textContent = card.dataset.caption;
  photoModal.showModal();
}));
$$(".modal-close").forEach((button) => button.addEventListener("click", () => button.closest("dialog").close()));

function toast(message) {
  const element = $("#toast");
  element.textContent = message;
  element.classList.add("show");
  setTimeout(() => element.classList.remove("show"), 2600);
}

$("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("hut-theme", document.body.classList.contains("dark") ? "dark" : "light");
});
if (localStorage.getItem("hut-theme") === "dark") document.body.classList.add("dark");

$("#shareButton").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    toast("Tautan sudah disalin — bagikan semangatnya!");
  } catch {
    toast("Salin URL halaman ini untuk berbagi.");
  }
});

$$("[data-action]").forEach((button) => button.addEventListener("click", () => {
  button.classList.toggle("done");
  button.querySelector("b").textContent = button.classList.contains("done") ? "✓" : "＋";
  toast(button.classList.contains("done") ? "Aksi ditandai selesai. Keren!" : "Aksi dibatalkan.");
}));

const target = new Date("2027-08-17T00:00:00+07:00");
function tick() {
  let remaining = Math.max(0, target - new Date());
  const days = Math.floor(remaining / 864e5);
  remaining %= 864e5;
  const hours = Math.floor(remaining / 36e5);
  remaining %= 36e5;
  const minutes = Math.floor(remaining / 6e4);
  const seconds = Math.floor(remaining / 1e3) % 60;
  $("#countdown").querySelectorAll("strong").forEach((element, index) => {
    element.textContent = String([days, hours, minutes, seconds][index]).padStart(2, "0");
  });
}
tick();
setInterval(tick, 1000);

const quizModal = $("#quizModal");
const questions = [
  ["Lagu kebangsaan Indonesia adalah…", ["Indonesia Raya", "Bagimu Negeri", "Tanah Airku"], 0],
  ["Batik Indonesia diakui UNESCO sebagai…", ["Warisan budaya tak benda", "Situs alam dunia", "Bahasa internasional"], 0],
  ["Semboyan Bhinneka Tunggal Ika berarti…", ["Berbeda-beda tetap satu", "Bersatu kita teguh", "Maju terus pantang mundur"], 0]
];
let questionIndex = 0;
let score = 0;
function showQuestion() {
  if (questionIndex >= questions.length) {
    $("#quizContent").innerHTML = `<div class="quiz-question"><span class="eyebrow">SELESAI</span><h2>Skormu ${score}/${questions.length}!</h2><p>${score === questions.length ? "Pengetahuanmu siap jadi energi baik untuk Indonesia." : "Setiap rasa ingin tahu adalah langkah untuk mengenal Indonesia lebih dekat."}</p><button class="button button-dark" onclick="quizModal.close()">Tutup <span>×</span></button></div>`;
    return;
  }
  const question = questions[questionIndex];
  $("#quizContent").innerHTML = `<div class="quiz-question"><span class="eyebrow">PERTANYAAN ${questionIndex + 1} / ${questions.length}</span><h2>${question[0]}</h2>${question[1].map((answer, index) => `<button class="quiz-option" data-answer="${index}">${answer}</button>`).join("")}</div>`;
  $$(".quiz-option").forEach((button) => button.addEventListener("click", () => {
    if (+button.dataset.answer === question[2]) score++;
    questionIndex++;
    showQuestion();
  }));
}
$("#quizButton").addEventListener("click", () => {
  questionIndex = 0;
  score = 0;
  showQuestion();
  quizModal.showModal();
});

$("#menuToggle").addEventListener("click", () => {
  const open = $("#mainNav").classList.toggle("open");
  $("#menuToggle").setAttribute("aria-expanded", open);
});
$$("nav a").forEach((a) => a.addEventListener("click", () => $("#mainNav").classList.remove("open")));
addEventListener("scroll", () => {
  $("#progress").style.width = `${scrollY / (document.body.scrollHeight - innerHeight) * 100}%`;
});