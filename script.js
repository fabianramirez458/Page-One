/**
 * COSMOS — script.js
 * Módulos: Planetas, Modal, Filtros, Quiz, Facts, Navbar
 */

"use strict";

/* ══════════════════════════════════════
   DATOS — Planetas del Sistema Solar
══════════════════════════════════════ */
const PLANETS = [
  {
    id: "mercurio",
    name: "Mercurio",
    emoji: "🪨",
    type: "rocky",
    typeLabel: "Rocoso",
    desc: "El planeta más pequeño y cercano al Sol, con cráteres y temperaturas extremas.",
    stats: {
      "Distancia al Sol": "57.9 M km",
      "Diámetro": "4,879 km",
      "Temperatura": "-180° / 430°C",
      "Lunas": "0",
    },
    funFact: "Un año en Mercurio dura solo 88 días terrestres, pero un día dura 59 días terrestres.",
    color: "#a0a0a0",
  },
  {
    id: "venus",
    name: "Venus",
    emoji: "🌑",
    type: "rocky",
    typeLabel: "Rocoso",
    desc: "El planeta más caliente del sistema solar gracias a su densa atmósfera de CO₂.",
    stats: {
      "Distancia al Sol": "108.2 M km",
      "Diámetro": "12,104 km",
      "Temperatura": "465°C",
      "Lunas": "0",
    },
    funFact: "Venus rota al revés: el Sol sale por el oeste y se pone por el este.",
    color: "#e8b87a",
  },
  {
    id: "tierra",
    name: "Tierra",
    emoji: "🌍",
    type: "rocky",
    typeLabel: "Rocoso",
    desc: "Nuestro hogar — el único planeta conocido con vida y agua líquida en superficie.",
    stats: {
      "Distancia al Sol": "149.6 M km",
      "Diámetro": "12,742 km",
      "Temperatura": "-89° / 58°C",
      "Lunas": "1",
    },
    funFact: "La Tierra tiene el mayor satélite natural en proporción a su tamaño de los planetas rocosos.",
    color: "#7ab8e8",
  },
  {
    id: "marte",
    name: "Marte",
    emoji: "🔴",
    type: "rocky",
    typeLabel: "Rocoso",
    desc: "El planeta rojo, hogar del volcán más alto del sistema solar: el Olympus Mons.",
    stats: {
      "Distancia al Sol": "227.9 M km",
      "Diámetro": "6,779 km",
      "Temperatura": "-140° / 20°C",
      "Lunas": "2",
    },
    funFact: "El Olympus Mons en Marte mide 21 km de altura, casi 3 veces el Everest.",
    color: "#e87a5a",
  },
  {
    id: "jupiter",
    name: "Júpiter",
    emoji: "🟠",
    type: "gas",
    typeLabel: "Gaseoso",
    desc: "El gigante del sistema solar, con su icónica Gran Mancha Roja, una tormenta centenaria.",
    stats: {
      "Distancia al Sol": "778.5 M km",
      "Diámetro": "139,820 km",
      "Temperatura": "-110°C (nubes)",
      "Lunas": "95",
    },
    funFact: "Júpiter tiene 95 lunas conocidas. Cabría el equivalente a 1,300 Tierras en su interior.",
    color: "#c8845a",
  },
  {
    id: "saturno",
    name: "Saturno",
    emoji: "🪐",
    type: "gas",
    typeLabel: "Gaseoso",
    desc: "Conocido por sus espectaculares anillos de hielo y roca que lo rodean.",
    stats: {
      "Distancia al Sol": "1,432 M km",
      "Diámetro": "116,460 km",
      "Temperatura": "-140°C",
      "Lunas": "146",
    },
    funFact: "Saturno es tan poco denso que flotaría en agua si hubiera un océano suficientemente grande.",
    color: "#e8d07a",
  },
  {
    id: "urano",
    name: "Urano",
    emoji: "🔵",
    type: "gas",
    typeLabel: "Gaseoso",
    desc: "Un gigante de hielo que rota de lado con una inclinación axial de 98 grados.",
    stats: {
      "Distancia al Sol": "2,867 M km",
      "Diámetro": "50,724 km",
      "Temperatura": "-224°C",
      "Lunas": "28",
    },
    funFact: "Urano rota casi de lado — se cree que fue golpeado por un objeto enorme en el pasado.",
    color: "#7ae8e8",
  },
  {
    id: "neptuno",
    name: "Neptuno",
    emoji: "🌊",
    type: "gas",
    typeLabel: "Gaseoso",
    desc: "El planeta más lejano, con los vientos más rápidos del sistema solar: 2,100 km/h.",
    stats: {
      "Distancia al Sol": "4,495 M km",
      "Diámetro": "49,244 km",
      "Temperatura": "-214°C",
      "Lunas": "16",
    },
    funFact: "Los vientos de Neptuno pueden alcanzar 2,100 km/h, más rápidos que el sonido.",
    color: "#5a7ae8",
  },
];

/* ══════════════════════════════════════
   DATOS — Preguntas del Quiz
══════════════════════════════════════ */
const QUIZ_QUESTIONS = [
  {
    question: "¿Cuál es el planeta más grande del sistema solar?",
    options: ["Saturno", "Neptuno", "Júpiter", "Urano"],
    correct: 2,
    explanation: "Júpiter es el gigante del sistema solar con 139,820 km de diámetro.",
  },
  {
    question: "¿Qué planeta tiene los anillos más famosos?",
    options: ["Júpiter", "Saturno", "Urano", "Neptuno"],
    correct: 1,
    explanation: "Los anillos de Saturno son los más visibles y están compuestos de hielo y roca.",
  },
  {
    question: "¿Cuál es el planeta más caliente del sistema solar?",
    options: ["Mercurio", "Marte", "Venus", "Júpiter"],
    correct: 2,
    explanation: "Venus, con 465°C constantes gracias a su densa atmósfera de CO₂.",
  },
  {
    question: "¿Cuántas lunas tiene Saturno?",
    options: ["95", "28", "146", "16"],
    correct: 2,
    explanation: "Saturno tiene 146 lunas conocidas, más que cualquier otro planeta.",
  },
  {
    question: "¿Qué planeta rota casi completamente de lado?",
    options: ["Neptuno", "Urano", "Marte", "Venus"],
    correct: 1,
    explanation: "Urano tiene una inclinación axial de 98°, rotando prácticamente de lado.",
  },
  {
    question: "¿Cuántos días dura un año en Mercurio?",
    options: ["365 días", "225 días", "88 días", "687 días"],
    correct: 2,
    explanation: "Mercurio completa su órbita alrededor del Sol en solo 88 días terrestres.",
  },
];

/* ══════════════════════════════════════
   DATOS — Curiosidades del Cosmos
══════════════════════════════════════ */
const FACTS = [
  { icon: "☀️", title: "El Sol", text: "El Sol representa el 99.86% de toda la masa del sistema solar." },
  { icon: "⚡", title: "Velocidad de la luz", text: "La luz tarda 8 minutos y 20 segundos en viajar del Sol a la Tierra." },
  { icon: "🌌", title: "Vía Láctea", text: "Nuestra galaxia tiene entre 200 y 400 mil millones de estrellas." },
  { icon: "🕳️", title: "Agujeros negros", text: "El agujero negro más cercano, Gaia BH1, está a solo 1,560 años luz." },
  { icon: "🌠", title: "Estrellas fugaces", text: "Son pequeños meteoroides que se queman al entrar en la atmósfera terrestre." },
  { icon: "🚀", title: "Voyager 1", text: "Lanzado en 1977, es el objeto humano más lejano: a más de 23 mil millones de km." },
];

/* ══════════════════════════════════════
   MÓDULO — Planetas
══════════════════════════════════════ */
function renderPlanets(filter = "all") {
  const grid = document.getElementById("planets-grid");
  if (!grid) return;

  grid.innerHTML = "";

  PLANETS.forEach((planet, index) => {
    const li = document.createElement("li");
    li.className = `planet-card ${filter !== "all" && planet.type !== filter ? "hidden" : ""}`;
    li.setAttribute("role", "button");
    li.setAttribute("tabindex", "0");
    li.setAttribute("aria-label", `Ver detalles de ${planet.name}`);
    li.style.animationDelay = `${index * 0.07}s`;

    li.innerHTML = `
      <span class="planet-emoji" aria-hidden="true">${planet.emoji}</span>
      <h3 class="planet-name">${planet.name}</h3>
      <span class="planet-type type-${planet.type}">${planet.typeLabel}</span>
      <p class="planet-desc">${planet.desc}</p>
    `;

    // Eventos: click y teclado
    li.addEventListener("click", () => openModal(planet));
    li.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(planet);
      }
    });

    grid.appendChild(li);
  });
}

/* ══════════════════════════════════════
   MÓDULO — Modal
══════════════════════════════════════ */
function openModal(planet) {
  const modal = document.getElementById("planet-modal");
  const inner = document.getElementById("modal-inner");

  const statsHTML = Object.entries(planet.stats)
    .map(([label, value]) => `
      <div class="stat-item">
        <span class="stat-label">${label}</span>
        <span class="stat-value">${value}</span>
      </div>
    `).join("");

  inner.innerHTML = `
    <span class="modal-emoji" aria-hidden="true">${planet.emoji}</span>
    <h2 class="modal-title" id="modal-title">${planet.name}</h2>
    <p class="modal-subtitle">${planet.desc}</p>
    <div class="modal-stats" role="list" aria-label="Estadísticas de ${planet.name}">
      ${statsHTML}
    </div>
    <div class="modal-fun-fact" role="note">
      <strong>✦ Dato curioso</strong>
      ${planet.funFact}
    </div>
  `;

  modal.showModal();
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const modal = document.getElementById("planet-modal");
  modal.close();
  document.body.style.overflow = "";
}

function initModal() {
  const modal = document.getElementById("planet-modal");
  const closeBtn = document.getElementById("modal-close");

  closeBtn?.addEventListener("click", closeModal);

  // Cerrar al hacer click fuera del modal
  modal?.addEventListener("click", (e) => {
    const rect = modal.getBoundingClientRect();
    const clickedOutside =
      e.clientX < rect.left || e.clientX > rect.right ||
      e.clientY < rect.top  || e.clientY > rect.bottom;
    if (clickedOutside) closeModal();
  });

  // Cerrar con Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.open) closeModal();
  });
}

/* ══════════════════════════════════════
   MÓDULO — Filtros
══════════════════════════════════════ */
function initFilters() {
  const buttons = document.querySelectorAll(".filter-btn");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Actualizar estado activo
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      // Re-renderizar planetas con filtro
      const filter = btn.dataset.filter;
      renderPlanets(filter);
    });
  });
}

/* ══════════════════════════════════════
   MÓDULO — Quiz
══════════════════════════════════════ */
const quiz = {
  questions: shuffleArray([...QUIZ_QUESTIONS]).slice(0, 5),
  current: 0,
  score: 0,
  answered: false,

  render() {
    const container = document.getElementById("quiz-content");
    if (!container) return;

    if (this.current >= this.questions.length) {
      this.showResult(container);
      return;
    }

    const q = this.questions[this.current];
    const letters = ["A", "B", "C", "D"];

    container.innerHTML = `
      <p class="quiz-counter">Pregunta ${this.current + 1} de ${this.questions.length}</p>
      <h3 class="quiz-question">${q.question}</h3>
      <ul class="quiz-options" role="list">
        ${q.options.map((opt, i) => `
          <li>
            <button
              class="quiz-option"
              data-index="${i}"
              aria-label="Opción ${letters[i]}: ${opt}"
            >
              <span class="option-letter" aria-hidden="true">${letters[i]}</span>
              ${opt}
            </button>
          </li>
        `).join("")}
      </ul>
    `;

    // Bind option clicks
    container.querySelectorAll(".quiz-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!this.answered) this.answer(parseInt(btn.dataset.index));
      });
    });
  },

  answer(selectedIndex) {
    this.answered = true;
    const q = this.questions[this.current];
    const isCorrect = selectedIndex === q.correct;
    if (isCorrect) this.score++;

    const container = document.getElementById("quiz-content");
    const options = container.querySelectorAll(".quiz-option");

    // Marcar opciones
    options.forEach((btn, i) => {
      btn.disabled = true;
      if (i === q.correct) btn.classList.add("correct");
      else if (i === selectedIndex) btn.classList.add("wrong");
    });

    // Mostrar feedback
    const feedback = document.createElement("div");
    feedback.className = `quiz-feedback ${isCorrect ? "correct" : "wrong"}`;
    feedback.innerHTML = isCorrect
      ? `✓ ¡Correcto! ${q.explanation}`
      : `✗ Incorrecto. ${q.explanation}`;

    const nextBtn = document.createElement("button");
    nextBtn.className = "quiz-next";
    nextBtn.textContent = this.current + 1 < this.questions.length
      ? "Siguiente →"
      : "Ver resultado";

    nextBtn.addEventListener("click", () => {
      this.current++;
      this.answered = false;
      this.render();
    });

    container.appendChild(feedback);
    container.appendChild(nextBtn);
  },

  showResult(container) {
    const pct = Math.round((this.score / this.questions.length) * 100);
    let emoji = pct >= 80 ? "🏆" : pct >= 60 ? "🌟" : "🚀";
    let msg = pct >= 80
      ? "¡Eres un experto espacial!"
      : pct >= 60
      ? "¡Buen conocimiento del cosmos!"
      : "¡Sigue explorando el universo!";

    container.innerHTML = `
      <div class="quiz-result">
        <div style="font-size:3.5rem;margin-bottom:0.75rem;">${emoji}</div>
        <h3>${this.score}/${this.questions.length}</h3>
        <p>${msg}</p>
        <p style="font-size:0.85rem;color:var(--text-muted);margin-bottom:1.5rem;">
          Puntaje: ${pct}%
        </p>
        <button class="quiz-restart">Intentar de nuevo</button>
      </div>
    `;

    container.querySelector(".quiz-restart").addEventListener("click", () => {
      this.questions = shuffleArray([...QUIZ_QUESTIONS]).slice(0, 5);
      this.current = 0;
      this.score = 0;
      this.answered = false;
      this.render();
    });
  },
};

/* ══════════════════════════════════════
   MÓDULO — Facts
══════════════════════════════════════ */
function renderFacts() {
  const grid = document.getElementById("facts-grid");
  if (!grid) return;

  FACTS.forEach((fact, i) => {
    const li = document.createElement("li");
    li.className = "fact-item";
    li.style.animationDelay = `${i * 0.1}s`;
    li.innerHTML = `
      <span class="fact-icon" aria-hidden="true">${fact.icon}</span>
      <div class="fact-text">
        <strong>${fact.title}</strong>
        ${fact.text}
      </div>
    `;
    grid.appendChild(li);
  });
}

/* ══════════════════════════════════════
   MÓDULO — Navbar mobile
══════════════════════════════════════ */
function initNavbar() {
  const toggle = document.querySelector(".nav-toggle");
  const links  = document.querySelector(".nav-links");

  toggle?.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen.toString());
  });

  // Cerrar al hacer click en un link
  links?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      links.classList.remove("open");
      toggle?.setAttribute("aria-expanded", "false");
    });
  });
}

/* ══════════════════════════════════════
   MÓDULO — Scroll reveal
══════════════════════════════════════ */
function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.animationPlayState = "running";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".planet-card, .fact-item").forEach((el) => {
    el.style.animationPlayState = "paused";
    observer.observe(el);
  });
}

/* ══════════════════════════════════════
   UTILIDAD — Mezclar array
══════════════════════════════════════ */
function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/* ══════════════════════════════════════
   INIT — Punto de entrada
══════════════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => {
  renderPlanets();
  initModal();
  initFilters();
  quiz.render();
  renderFacts();
  initNavbar();
  initScrollReveal();
});
