const lessons = [
  {
    id: "venus",
    category: "Ciencia",
    icon: "◉",
    title: "En Venus, un día dura más que un año",
    body: "Venus tarda unos 243 días terrestres en completar una vuelta sobre su eje. En cambio, completa su órbita alrededor del Sol en unos 225 días terrestres. Por eso, su rotación es más lenta que su año.",
    takeaway: "En Venus, el planeta termina su año antes de terminar un día.",
    source: "NASA Solar System Exploration",
    url: "https://science.nasa.gov/venus/",
    question: "¿Qué dura más en Venus?",
    answers: ["Una vuelta alrededor del Sol", "Una rotación sobre su eje", "Ambas duran lo mismo", "No se puede medir"],
    correct: 1,
    explanation: "¡Exacto! Su rotación dura unos 243 días terrestres, mientras que su órbita dura unos 225."
  },
  {
    id: "memory",
    category: "Ciencia",
    icon: "◉",
    title: "Recordar también implica olvidar",
    body: "La memoria no funciona como una grabación perfecta. El cerebro reconstruye los recuerdos y, al aprender información nueva, puede reforzar unas conexiones y dejar otras menos accesibles. Repasar en distintos momentos ayuda a recuperar lo aprendido.",
    takeaway: "Un repaso breve después de un intervalo suele ayudar más que repetirlo todo de una vez.",
    source: "National Institute of Neurological Disorders and Stroke",
    url: "https://www.ninds.nih.gov/health-information/disorders/brain-basics-understanding-sleep",
    question: "¿Qué ayuda a fijar mejor un aprendizaje?",
    answers: ["Repasar espaciadamente", "Leerlo una sola vez", "Estudiar solo al final", "Evitar recordar activamente"],
    correct: 0,
    explanation: "Correcto. Recuperar la información en sesiones separadas favorece el aprendizaje duradero."
  },
  {
    id: "printing",
    category: "Historia",
    icon: "◷",
    title: "La imprenta multiplicó el alcance de las ideas",
    body: "En la Europa del siglo XV, Johannes Gutenberg desarrolló una imprenta con tipos metálicos móviles que permitió producir libros en serie con mayor rapidez que la copia manual. La impresión transformó la circulación del conocimiento.",
    takeaway: "Una innovación técnica puede cambiar quién accede a las ideas y cómo se comparten.",
    source: "The British Library",
    url: "https://www.bl.uk/learning/timeline/item126648.html",
    question: "¿Qué permitió la imprenta de tipos móviles?",
    answers: ["Copiar libros más deprisa", "Eliminar todos los manuscritos", "Imprimir fotografías", "Crear el primer alfabeto"],
    correct: 0,
    explanation: "Así es: los tipos móviles hicieron posible reutilizar letras y producir muchas copias con más rapidez."
  },
  {
    id: "caspian",
    category: "Geografía",
    icon: "⌖",
    title: "El mar Caspio es un lago gigantesco",
    body: "Aunque se llama mar, el Caspio está rodeado de tierra y no tiene conexión natural con el océano. Por eso se considera el lago interior más grande del mundo. Sus costas pertenecen a cinco países.",
    takeaway: "El nombre de un lugar no siempre describe su geografía: el Caspio es un lago interior.",
    source: "Encyclopaedia Britannica",
    url: "https://www.britannica.com/place/Caspian-Sea",
    question: "¿Qué tipo de cuerpo de agua es el mar Caspio?",
    answers: ["Un océano", "Un lago interior", "Un golfo conectado al Pacífico", "Un río"],
    correct: 1,
    explanation: "Correcto. Está rodeado de tierra y es el lago interior más grande del planeta."
  },
  {
    id: "octopus",
    category: "Naturaleza",
    icon: "✿",
    title: "Los pulpos tienen tres corazones",
    body: "Dos corazones bombean sangre hacia las branquias. El tercero la impulsa al resto del cuerpo. La sangre de los pulpos es azulada porque usa hemocianina, una molécula con cobre, para transportar oxígeno.",
    takeaway: "En los pulpos, la hemocianina ayuda a transportar oxígeno y da a la sangre su tono azulado.",
    source: "Smithsonian Ocean",
    url: "https://ocean.si.edu/ocean-life/invertebrates/octopuses",
    question: "¿Cuántos corazones tiene un pulpo?",
    answers: ["Uno", "Dos", "Tres", "Cuatro"],
    correct: 2,
    explanation: "¡Sí! Dos bombean sangre a las branquias y uno al resto del cuerpo."
  },
  {
    id: "honey",
    category: "Naturaleza",
    icon: "✿",
    title: "Las abejas se orientan con una danza",
    body: "Cuando una abeja encuentra alimento, puede realizar una danza que comunica a otras abejas la dirección y la distancia aproximada de la fuente respecto al Sol. Es una forma notable de comunicación animal.",
    takeaway: "La danza de la abeja convierte el movimiento en información sobre dónde buscar alimento.",
    source: "National Geographic Education",
    url: "https://education.nationalgeographic.org/resource/honeybee/",
    question: "¿Qué puede comunicar la danza de una abeja?",
    answers: ["La edad de la colmena", "La ubicación aproximada del alimento", "El clima del próximo mes", "El color de las flores"],
    correct: 1,
    explanation: "Exacto. La dirección y la duración de la danza ayudan a indicar dónde está el alimento."
  },
  {
    id: "music",
    category: "Cultura",
    icon: "♫",
    title: "El silencio también forma parte de la música",
    body: "En una partitura, los silencios indican pausas medidas. No son simplemente ausencia de sonido: organizan el ritmo y crean expectativas, igual que las notas. En algunas obras, una pausa puede ser tan expresiva como una melodía.",
    takeaway: "En música, el ritmo se construye con sonidos y también con pausas.",
    source: "The Metropolitan Museum of Art",
    url: "https://www.metmuseum.org/toah/hd/musi/hd_musi.htm",
    question: "¿Qué papel puede tener el silencio en una pieza musical?",
    answers: ["Ninguno: siempre es un error", "Organizar el ritmo y la expresión", "Cambiar la afinación del instrumento", "Reemplazar la partitura"],
    correct: 1,
    explanation: "Así es. Las pausas son parte del ritmo y pueden aportar expresión."
  },
  {
    id: "maps",
    category: "Geografía",
    icon: "⌖",
    title: "Todo mapa plano distorsiona algo",
    body: "La superficie curva de la Tierra no puede representarse en un plano sin distorsión. Algunas proyecciones conservan mejor las formas, otras las áreas o las distancias. Por eso, los mapas se diseñan según el propósito.",
    takeaway: "No existe una proyección plana perfecta para todos los usos.",
    source: "U.S. Geological Survey",
    url: "https://www.usgs.gov/programs/national-geospatial-program/map-projections",
    question: "¿Por qué los mapas planos distorsionan la Tierra?",
    answers: ["Porque la Tierra es curva", "Porque los continentes se mueven cada día", "Porque los mapas no usan escala", "Porque el norte cambia de lugar"],
    correct: 0,
    explanation: "Correcto. Proyectar una superficie curva sobre un plano exige sacrificar alguna propiedad."
  }
];

const progressKey = "curio-learned-v1";
const categories = ["Todo", ...new Set(lessons.map((lesson) => lesson.category))];
let activeCategory = "Todo";
let visibleLessons = lessons;
let currentIndex = getDailyIndex();
let selectedAnswer = null;
let hasAnswered = false;

function getDailyIndex() {
  const day = new Date();
  const start = new Date(day.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((day - start) / 86400000);
  return dayOfYear % lessons.length;
}

function getLearned() {
  return JSON.parse(localStorage.getItem(progressKey) || "[]");
}

function setDate() {
  document.getElementById("today-date").textContent = new Intl.DateTimeFormat("es", { day: "numeric", month: "long", year: "numeric" }).format(new Date());
}

function renderFilters() {
  const container = document.getElementById("filters");
  container.innerHTML = categories.map((category) => `<button class="filter-button" type="button" data-category="${category}" aria-pressed="${category === activeCategory}">${category}</button>`).join("");
  container.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      visibleLessons = activeCategory === "Todo" ? lessons : lessons.filter((lesson) => lesson.category === activeCategory);
      currentIndex = 0;
      resetAnswer();
      renderFilters();
      renderLesson();
    });
  });
}

function resetAnswer() {
  selectedAnswer = null;
  hasAnswered = false;
}

function renderLesson() {
  const lesson = visibleLessons[currentIndex];
  const card = document.getElementById("lesson-card");
  const count = String(currentIndex + 1).padStart(2, "0");
  const total = String(visibleLessons.length).padStart(2, "0");
  document.getElementById("lesson-counter").textContent = `${count} / ${total}`;
  card.innerHTML = `
    <div class="lesson-top"><span class="category-tag"><span aria-hidden="true">${lesson.icon}</span>${lesson.category}</span><span class="read-time">LECTURA DE 3 MIN</span></div>
    <div class="lesson-content">
      <h3>${lesson.title}</h3>
      <p class="lesson-body">${lesson.body}</p>
      <div class="fact-box"><span class="fact-symbol" aria-hidden="true">✳</span><p>${lesson.takeaway}</p></div>
      <div class="source-row">Para seguir explorando: <a href="${lesson.url}" target="_blank" rel="noopener noreferrer">${lesson.source} <span aria-hidden="true">↗</span></a></div>
    </div>
    <div class="quiz">
      <div class="quiz-heading"><span aria-hidden="true">✳</span><h4>${lesson.question}</h4></div>
      <div class="answers" role="group" aria-label="Opciones de respuesta">${lesson.answers.map((answer, index) => `<button class="answer-button" type="button" data-answer="${index}" aria-pressed="false"><span class="answer-letter">${String.fromCharCode(65 + index)}</span>${answer}</button>`).join("")}</div>
      <div class="quiz-footer"><p class="feedback" id="feedback" aria-live="polite">Elige una respuesta para comprobar lo que recuerdas.</p><div class="quiz-actions"><button class="primary-button" id="check-answer" type="button" disabled>Comprobar</button><button class="next-button" id="next-lesson" type="button" aria-label="Siguiente lección">Siguiente →</button></div></div>
    </div>`;

  const answerButtons = [...card.querySelectorAll(".answer-button")];
  answerButtons.forEach((button) => button.addEventListener("click", () => {
    if (hasAnswered) return;
    selectedAnswer = Number(button.dataset.answer);
    answerButtons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    document.getElementById("check-answer").disabled = false;
  }));
  document.getElementById("check-answer").addEventListener("click", () => checkAnswer(lesson, answerButtons));
  document.getElementById("next-lesson").addEventListener("click", nextLesson);
}

function checkAnswer(lesson, answerButtons) {
  if (selectedAnswer === null || hasAnswered) return;
  hasAnswered = true;
  const correct = selectedAnswer === lesson.correct;
  const feedback = document.getElementById("feedback");
  feedback.textContent = correct ? lesson.explanation : `No exactamente. La respuesta correcta era «${lesson.answers[lesson.correct]}». ${lesson.takeaway}`;
  if (!correct) feedback.classList.add("error");
  answerButtons.forEach((button, index) => {
    button.disabled = true;
    if (index === lesson.correct) button.classList.add("is-correct");
    else if (index === selectedAnswer) button.classList.add("is-wrong");
  });
  const learned = getLearned();
  if (!learned.includes(lesson.id)) {
    learned.push(lesson.id);
    localStorage.setItem(progressKey, JSON.stringify(learned));
  }
  updateProgress();
}

function nextLesson() {
  currentIndex = (currentIndex + 1) % visibleLessons.length;
  resetAnswer();
  renderLesson();
  document.getElementById("lesson-card").scrollIntoView({ behavior: "smooth", block: "start" });
}

function updateProgress() {
  const learnedCount = getLearned().length;
  document.getElementById("learned-count").textContent = learnedCount;
  document.getElementById("progress-fill").style.width = `${Math.min(learnedCount / lessons.length * 100, 100)}%`;
  document.querySelector(".progress-track").setAttribute("aria-valuenow", String(learnedCount));
  document.getElementById("progress-caption").textContent = learnedCount === 0 ? "Cada respuesta suma. ¡Empecemos!" : learnedCount === lessons.length ? "¡Has completado todas las cápsulas!" : "Vas construyendo tu biblioteca de ideas.";
}

setDate();
renderFilters();
renderLesson();
updateProgress();
