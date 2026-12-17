const WEEKS_DATA = {
  week1: {
    title: "Semana 1: Postura, afinación y primeros acordes con pulso",
    summary:
      "Objetivo: sacar un sonido limpio, entender cómo afinar y sostener un rasgueo constante sin detenerte en cada cambio.",
    items: [
      { day: "Día 1", desc: "Conocer la guitarra, postura relajada y afinación." },
      { day: "Día 2", desc: "Mano derecha: pulso constante hacia abajo y arriba." },
      { day: "Día 3", desc: "Primeros acordes abiertos (Mi menor y La mayor)." },
      { day: "Día 4", desc: "Cambios lentos pero continuos entre dos acordes." },
      { day: "Día 5", desc: "Sumar Re mayor y Sol mayor en ruedas simples." },
      { day: "Día 6", desc: "Progresiones inspiradas en el rock nacional." },
      { day: "Día 7", desc: "Repaso libre y tocar 1 minuto sin cortar el ritmo." }
    ]
  },
  week2: {
    title: 'Semana 2: Fluidez, dinámicas y camino a "De Música Ligera"',
    summary:
      "Objetivo: ganar velocidad limpia en los cambios, trabajar acentos y armar una versión accesible de \"De Música Ligera\".",
    items: [
      { day: "Día 8", desc: "Transiciones más limpias y control de cuerdas al aire." },
      { day: "Día 9", desc: "Dinámicas: alternar pasajes suaves y rasgueo firme." },
      { day: "Día 10", desc: "Armonía y pulso base de \"De Música Ligera\"." },
      { day: "Día 11", desc: "Acercamiento gradual al motivo / riff adaptado." },
      { day: "Día 12", desc: "Unir estrofa y estribillo manteniendo el tiempo." },
      { day: "Día 13", desc: "Ajustar detalles y grabar un audio o video de prueba." },
      { day: "Día 14", desc: "Tocada completa del recorrido y próximos pasos." }
    ]
  }
};

const STORAGE_KEY = "guitarra_2_semanas_dias_v1";

const tabButtons = document.querySelectorAll(".tab-btn");
const weekContent = document.getElementById("week-content");
const daysGrid = document.getElementById("days-grid");
const progressLabel = document.getElementById("progress-label");
const progressFill = document.getElementById("progress-fill");
const resetBtn = document.getElementById("reset-progress");

function renderWeek(weekKey) {
  const week = WEEKS_DATA[weekKey];
  if (!week || !weekContent) return;

  const cardsHtml = week.items
    .map(
      (item) => `
      <div class="day-box">
        <strong>${item.day}</strong>
        <span>${item.desc}</span>
      </div>
    `
    )
    .join("");

  weekContent.innerHTML = `
    <h3>${week.title}</h3>
    <p>${week.summary}</p>
    <div class="week-days">${cardsHtml}</div>
  `;
}

function loadCompletedDays() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((n) => Number.isInteger(n) && n >= 1 && n <= 14) : [];
  } catch {
    return [];
  }
}

function saveCompletedDays(days) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(days));
  } catch {
    // Si el almacenamiento no está disponible, se continúa en memoria.
  }
}

function updateProgressUI(completedDays) {
  const count = completedDays.length;
  const percent = Math.round((count / 14) * 100);
  if (progressLabel) {
    progressLabel.textContent = `countde14díascompletados({percent}%)`;
  }
  if (progressFill) {
    progressFill.style.width = `${percent}%`;
  }
}

function renderDaysChecklist() {
  if (!daysGrid) return;
  let completed = loadCompletedDays();
  updateProgressUI(completed);

  daysGrid.innerHTML = "";
  for (let day = 1; day <= 14; day++) {
    const isDone = completed.includes(day);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "day-toggle";
    btn.setAttribute("aria-pressed", String(isDone));
    btn.innerHTML = `<span>Día day</span><span>{isDone ? "✓" : "○"}</span>`;

    btn.addEventListener("click", () => {
      if (completed.includes(day)) {
        completed = completed.filter((d) => d !== day);
      } else {
        completed = [...completed, day].sort((a, b) => a - b);
      }
      saveCompletedDays(completed);
      btn.setAttribute("aria-pressed", String(completed.includes(day)));
      btn.lastElementChild.textContent = completed.includes(day) ? "✓" : "○";
      updateProgressUI(completed);
    });

    daysGrid.appendChild(btn);
  }

  if (resetBtn) {
    resetBtn.onclick = () => {
      completed = [];
      saveCompletedDays(completed);
      renderDaysChecklist();
    };
  }
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => {
      b.classList.remove("is-active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("is-active");
    btn.setAttribute("aria-selected", "true");
    renderWeek(btn.dataset.week);
  });
});

renderWeek("week1");
renderDaysChecklist();

