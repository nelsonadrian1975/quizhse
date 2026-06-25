const quizCatalog = [
  {
    id: "001",
    titulo: "Uso correcto de extintores",
    descripcion: "Mini desafío HSE sobre selección y uso básico de extintores.",
    fecha: "2026-06-25",
    path: "quizzes/quiz-001-extintores.js"
  },
  {
    id: "002",
    titulo: "Uso correcto de extintores",
    descripcion: "Mini desafío HSE sobre selección y uso básico de extintores.",
    fecha: "2026-06-25",
    path: "quizzes/quiz-001-extintores.js"
  },
  {
    id: "002",
    titulo: "Verdadero o falso: equipo de protección personal",
    descripcion: "Decide si las afirmaciones sobre EPP son verdaderas o falsas.",
    fecha: "2026-06-26",
    path: "quizzes/quiz-002-verdadero-falso.js"
  },
  {
    id: "003",
    titulo: "Relacionar conceptos HSE",
    descripcion: "Asocia cada concepto con su definición correcta.",
    fecha: "2026-06-27",
    path: "quizzes/quiz-003-relacionar-conceptos.js"
  },
  {
    id: "004",
    titulo: "Ordenar pasos: procedimiento de evacuación",
    descripcion: "Coloca en orden los pasos para una evacuación segura.",
    fecha: "2026-06-28",
    path: "quizzes/quiz-004-ordenar-pasos.js"
  },
  {
    id: "005",
    titulo: "Selecciona la parte segura en la imagen",
    descripcion: "Haz clic en la opción que describe la zona segura de la escena.",
    fecha: "2026-06-29",
    path: "quizzes/quiz-005-seleccionar-imagen.js"
  },
  {
    id: "006",
    titulo: "Identifica el error en la escena",
    descripcion: "Encuentra la falla de seguridad en la escena de trabajo.",
    fecha: "2026-06-30",
    path: "quizzes/quiz-006-identificar-errores.js"
  },
  {
    id: "007",
    titulo: "Arrastra y suelta: clasifica elementos de seguridad",
    descripcion: "Arrastra cada elemento a su categoría correcta.",
    fecha: "2026-07-01",
    path: "quizzes/quiz-007-arrastrar-soltar.js"
  },
  {
    id: "008",
    titulo: "Completar frases HSE",
    descripcion: "Llena los espacios en blanco con la palabra correcta.",
    fecha: "2026-07-02",
    path: "quizzes/quiz-008-completar-frases.js"
  },
  {
    id: "009",
    titulo: "Clasificar por categoría",
    descripcion: "Ubica cada elemento en su categoría correcta.",
    fecha: "2026-07-03",
    path: "quizzes/quiz-009-clasificar-elementos.js"
  },
  {
    id: "010",
    titulo: "Mini caso práctico de decisión",
    descripcion: "Toma la mejor decisión en este caso de seguridad realista.",
    fecha: "2026-07-04",
    path: "quizzes/quiz-010-mini-caso.js"
  }
  ,
  {
    id: "011",
    titulo: "Ingreso Seguro a Espacios Confinados",
    descripcion: "Pon a prueba tus conocimientos sobre el ingreso seguro a espacios confinados en operaciones de perforación.",
    fecha: "2026-06-24",
    path: "quizzes/quiz-002-espacios-confinados.js"
  },
  {
    id: "012",
    titulo: "Cinco Reglas de Oro del Aislamiento Eléctrico",
    descripcion: "Ordena los pasos correctos para realizar un aislamiento eléctrico seguro antes de intervenir un equipo o instalación.",
    fecha: "2026-06-24",
    path: "quizzes/quiz-003-cinco-reglas-aislamiento-electrico.js"
  },
  {
    id: "013",
    titulo: "Uso correcto del arnés en el armado de controles BOP",
    descripcion: "Pon a prueba tus conocimientos sobre trabajo seguro en altura durante el armado de controles BOP.",
    fecha: "2026-06-24",
    path: "quizzes/quiz-001-arnes-bop.js"
  }
];

const quizConfig = quizCatalog.reduce((acc, quiz) => {
  acc[quiz.id] = quiz.path;
  return acc;
}, {});

const contentElement = document.getElementById("content");

function getUrlQuizId() {
  const params = new URLSearchParams(window.location.search);
  return params.get("quiz");
}

function getTodayQuiz() {
  const today = new Date().toISOString().slice(0, 10);
  return quizCatalog.find((quiz) => quiz.fecha === today) || null;
}

function shouldShowQuizList() {
  return new URLSearchParams(window.location.search).get("list") === "1";
}

function loadQuizScript(path) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = path;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`No se pudo cargar ${path}`));
    document.body.appendChild(script);
  });
}

function renderWelcome(quiz) {
  const imageHtml = quiz.imagen
    ? `<div class="image-box welcome-image"><img src="${quiz.imagen}" alt="${quiz.imagenAlt || quiz.titulo}" /></div>`
    : "";

  const html = `
    <section class="card">
      <div class="hero-title">${quiz.titulo}</div>
      ${imageHtml}
      <p class="hero-copy">${quiz.descripcion}</p>
      <p class="hero-copy" style="margin-top: 14px;"><strong>Duración:</strong> 2 minutos</p>
      <button class="button-primary" id="start-button">Comenzar</button>
    </section>
  `;
  contentElement.innerHTML = html;

  document.getElementById("start-button").addEventListener("click", () => {
    startQuiz(quiz);
  });
}

function renderQuizSelection(isAdminList = false) {
  const title = isAdminList ? "Lista de quizzes (modo especial)" : "Elige tu quiz HSE";
  const description = isAdminList
    ? "Esta vista muestra todos los quizzes disponibles. Solo accede aquí con ?list=1 o cuando necesites seleccionar manualmente otro quiz."
    : "Puedes seleccionar el quiz del día o elegir otro tipo según tu interés.";

  const html = `
    <section class="card">
      <div class="hero-title">${title}</div>
      <p class="hero-copy">${description}</p>
      <div class="quiz-selection-list">
        ${quizCatalog
          .map(
            (quiz) => `
              <button class="button-secondary quiz-select-item" data-quiz-id="${quiz.id}">
                <strong>${quiz.id}</strong> - ${quiz.titulo}
                <span>${quiz.descripcion}</span>
              </button>
            `
          )
          .join("")}
      </div>
      ${isAdminList ? '<button class="button-primary" id="daily-quiz-button">Volver al quiz del día</button>' : ""}
    </section>
  `;
  contentElement.innerHTML = html;

  document.querySelectorAll(".quiz-select-item").forEach((button) => {
    button.addEventListener("click", () => {
      const quizId = button.dataset.quizId;
      const quiz = quizCatalog.find((item) => item.id === quizId);
      if (!quiz) return;
      loadQuizScript(quiz.path)
        .then(() => {
          const loadedQuiz = window.quizData || (typeof quizData !== "undefined" ? quizData : undefined);
          if (loadedQuiz) {
            renderWelcome(loadedQuiz);
          }
        })
        .catch((error) => {
          contentElement.innerHTML = `<section class="card"><p>No se pudo cargar el quiz. ${error.message}</p></section>`;
        });
    });
  });

  const dailyQuizButton = document.getElementById("daily-quiz-button");
  if (dailyQuizButton) {
    dailyQuizButton.addEventListener("click", async () => {
      const todayQuiz = getTodayQuiz();
      if (!todayQuiz) {
        contentElement.innerHTML = `<section class="card"><p>No hay quiz del día disponible.</p></section>`;
        return;
      }
      try {
        await loadQuizScript(todayQuiz.path);
        const loadedQuiz = window.quizData || (typeof quizData !== "undefined" ? quizData : undefined);
        if (!loadedQuiz) {
          throw new Error("quizData no está definido después de cargar el script");
        }
        renderWelcome(loadedQuiz);
      } catch (error) {
        contentElement.innerHTML = `<section class="card"><p>No se pudo cargar el quiz del día. ${error.message}</p></section>`;
      }
    });
  }
}

function startQuiz(quiz) {
  quiz.current = 0;
  quiz.score = 0;
  quiz.userAnswers = [];
  renderQuestion(quiz);
}

function renderProgressSegments(quiz) {
  const total = quiz.preguntas ? quiz.preguntas.length : 1;
  return Array.from({ length: total })
    .map((_, index) => `
      <span class="progress-segment ${index <= quiz.current ? "filled" : ""}"></span>
    `)
    .join("");
}

const quizTypeRenderers = {
  opcion_multiple: renderOpcionMultiple,
  verdadero_falso: renderVerdaderoFalso,
  relacionar_conceptos: renderRelacionarConceptos,
  ordenar_pasos: renderOrdenarPasos,
  seleccionar_imagen: renderSeleccionarImagen,
  identificar_errores: renderIdentificarErrores,
  arrastrar_soltar: renderArrastrarSoltar,
  completar_frases: renderCompletarFrases,
  clasificar_elementos: renderClasificarElementos,
  mini_caso: renderMiniCaso
};

function getQuizQuestions(quiz) {
  return quiz.preguntas || [quiz];
}

function renderQuestion(quiz) {
  const questions = getQuizQuestions(quiz);
  const question = questions[quiz.current];
  const total = questions.length;

  contentElement.innerHTML = `
    <section class="card question-card">
      <div class="progress">
        <span>Pregunta ${quiz.current + 1} de ${total}</span>
        <div class="progress-bar">${renderProgressSegments(quiz)}</div>
      </div>
      <h2>${question.pregunta || quiz.titulo}</h2>
      <div id="question-content">
        <div id="question-image"></div>
        <div id="question-body"></div>
      </div>
    </section>
  `;

  renderQuestionImage(quiz, question, document.getElementById("question-image"));
  const renderer = quizTypeRenderers[quiz.tipo] || renderOpcionMultiple;
  renderer(quiz, question, document.getElementById("question-body"));
}

function renderQuestionImage(quiz, question, container) {
  const imagePath = (question && question.imagen) || quiz.imagen;
  if (!imagePath) return;

  const imageBox = document.createElement("div");
  imageBox.className = "image-box";
  const img = document.createElement("img");
  img.src = imagePath;
  img.alt = (question && question.imagenAlt) || quiz.imagenAlt || "Imagen de la escena";
  imageBox.appendChild(img);
  container.appendChild(imageBox);
}

function renderOpcionMultiple(quiz, question, container) {
  const element = document.createElement("div");
  element.className = "option-list";
  (question.opciones || []).forEach((option) => {
    const item = document.createElement("button");
    item.className = "option-item button-secondary";
    item.textContent = option;
    item.addEventListener("click", () => handleAnswer(quiz, question, option, option === question.respuestaCorrecta));
    element.appendChild(item);
  });
  container.appendChild(element);
}

function renderVerdaderoFalso(quiz, question, container) {
  const element = document.createElement("div");
  element.className = "option-list";
  ["Verdadero", "Falso"].forEach((option) => {
    const item = document.createElement("button");
    item.className = "option-item button-secondary";
    item.textContent = option;
    item.addEventListener("click", () => {
      const isCorrect = option.toLowerCase() === String(question.respuestaCorrecta).toLowerCase();
      handleAnswer(quiz, question, option, isCorrect);
    });
    element.appendChild(item);
  });
  container.appendChild(element);
}

function renderRelacionarConceptos(quiz, question, container) {
  const pairs = question.pares || [];
  const options = shuffle([...new Set(pairs.map((item) => item.right))]);
  question.selections = question.selections || {};
  question.selectedLeft = typeof question.selectedLeft === "number" ? question.selectedLeft : null;

  const html = `
    <div class="match-grid">
      <div class="match-column">
        <h3>Conceptos</h3>
        ${pairs
          .map(
            (pair, index) => `
              <button class="match-left-item ${question.selectedLeft === index ? "active" : ""}" data-index="${index}">
                <span>${pair.left}</span>
                <strong>${question.selections[index] || "Selecciona una definición"}</strong>
              </button>
            `
          )
          .join("")}
      </div>
      <div class="match-column">
        <h3>Definiciones disponibles</h3>
        ${options
          .map((option) => {
            const isAssigned = Object.values(question.selections).includes(option);
            return `
              <button class="option-item button-secondary match-right-item ${isAssigned ? "assigned" : ""}" data-value="${option}" ${isAssigned ? "disabled" : ""}>
                ${option}
              </button>
            `;
          })
          .join("")}
      </div>
    </div>
    <div class="match-help">Selecciona un concepto y luego elige la definición correcta.</div>
    <button class="button-primary" id="verify-match-button">Verificar respuestas</button>
  `;

  container.innerHTML = html;

  container.querySelectorAll(".match-left-item").forEach((button) => {
    button.addEventListener("click", () => {
      question.selectedLeft = Number(button.dataset.index);
      renderRelacionarConceptos(quiz, question, container);
    });
  });

  container.querySelectorAll(".match-right-item").forEach((button) => {
    button.addEventListener("click", () => {
      if (question.selectedLeft === null) return;
      const value = button.dataset.value;
      question.selections[question.selectedLeft] = value;
      renderRelacionarConceptos(quiz, question, container);
    });
  });

  document.getElementById("verify-match-button").addEventListener("click", () => {
    const isCorrect = pairs.every((pair, index) => question.selections[index] === pair.right);
    handleAnswer(quiz, question, question.selections, isCorrect);
  });
}

function renderOrdenarPasos(quiz, question, container) {
  if (!question.currentOrder) {
    question.currentOrder = shuffleUntilDifferent(question.pasos);
  }

  const html = `
    <div class="order-list" id="order-list">
      ${question.currentOrder
        .map(
          (paso, index) => `
            <div class="order-step" data-index="${index}">
              <span class="step-number">${index + 1}</span>
              <span>${paso}</span>
              <div class="order-controls">
                <button class="button-small" data-action="up">↑</button>
                <button class="button-small" data-action="down">↓</button>
              </div>
            </div>
          `
        )
        .join("")}
    </div>
    <button class="button-primary" id="verify-order-button">Verificar orden</button>
  `;

  container.innerHTML = html;
  const orderList = container.querySelector("#order-list");
  orderList.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const stepElement = button.closest(".order-step");
    const index = Number(stepElement.dataset.index);
    const action = button.dataset.action;
    if (action === "up" && index > 0) {
      [question.currentOrder[index - 1], question.currentOrder[index]] = [question.currentOrder[index], question.currentOrder[index - 1]];
    }
    if (action === "down" && index < question.currentOrder.length - 1) {
      [question.currentOrder[index + 1], question.currentOrder[index]] = [question.currentOrder[index], question.currentOrder[index + 1]];
    }
    renderOrdenarPasos(quiz, question, container);
  });

  document.getElementById("verify-order-button").addEventListener("click", () => {
    const isCorrect = question.currentOrder.join("|") === question.pasos.join("|");
    handleAnswer(quiz, question, question.currentOrder, isCorrect);
  });
}

function renderSeleccionarImagen(quiz, question, container) {
  question.selectedArea = question.selectedArea || null;

  container.innerHTML = "";

  const quizWrapper = document.createElement("div");
  quizWrapper.className = "image-quiz";

  const optionList = document.createElement("div");
  optionList.className = "option-list";

  (question.areas || []).forEach((area) => {
    const optionButton = document.createElement("button");
    optionButton.type = "button";
    optionButton.className = "option-item button-secondary";
    optionButton.textContent = area.texto;
    optionButton.dataset.value = area.texto;
    if (question.selectedArea === area.texto) {
      optionButton.classList.add("selected");
    }
    optionList.appendChild(optionButton);
  });

  quizWrapper.appendChild(optionList);

  const confirmButton = document.createElement("button");
  confirmButton.type = "button";
  confirmButton.id = "confirm-selection";
  confirmButton.className = "button-primary button-confirm";
  quizWrapper.appendChild(confirmButton);

  container.appendChild(quizWrapper);

  const optionButtons = Array.from(optionList.querySelectorAll(".option-item"));

  container.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    if (button.classList.contains("option-item")) {
      question.selectedArea = button.dataset.value;
      optionButtons.forEach((btn) => {
        btn.classList.toggle("selected", btn === button);
      });
      updateImageSelectionState(question, optionButtons, confirmButton);
      return;
    }

    if (button.id === "confirm-selection") {
      if (!question.selectedArea) return;
      const selected = question.selectedArea;
      handleAnswer(quiz, question, selected, selected === question.respuestaCorrecta);
    }
  });

  updateImageSelectionState(question, optionButtons, confirmButton);
}

function updateImageSelectionState(question, optionButtons, confirmButton) {
  const hasSelection = Boolean(question.selectedArea);
  optionButtons.forEach((btn) => {
    btn.classList.toggle("selected", btn.dataset.value === question.selectedArea);
  });

  confirmButton.textContent = hasSelection ? "Confirmar respuesta" : "Selecciona una opción";
  confirmButton.disabled = !hasSelection;
  confirmButton.classList.toggle("disabled", !hasSelection);
}

function renderIdentificarErrores(quiz, question, container) {
  const element = document.createElement("div");
  element.className = "option-list";
  (question.opciones || []).forEach((option) => {
    const item = document.createElement("button");
    item.className = "option-item button-secondary";
    item.textContent = option;
    item.addEventListener("click", () => {
      const isCorrect = option === question.respuestaCorrecta;
      handleAnswer(quiz, question, option, isCorrect);
    });
    element.appendChild(item);
  });
  container.appendChild(element);
}

function renderArrastrarSoltar(quiz, question, container) {
  if (!question.state) {
    question.state = {
      source: shuffle(question.items.map((item) => ({ ...item }))),
      targets: question.categorias.reduce((acc, categoria) => {
        acc[categoria] = [];
        return acc;
      }, {}),
      selectedItemId: null
    };
  }

  const zonesHtml = question.categorias
    .map(
      (categoria) => `
        <div class="drop-zone" data-category="${categoria}">
          <h4>${categoria}</h4>
          <div class="drop-items">
            ${question.state.targets[categoria]
              .map((item) => `<div class="draggable-item" data-id="${item.id}">${item.texto}</div>`)
              .join("")}
          </div>
        </div>
      `
    )
    .join("");

  const html = `
    <div class="drag-drop-hint">Toca un elemento y luego el área destino.</div>
    <div class="drag-drop-board">
      <div class="drop-zone source-zone" data-category="source">
        <h4>Origen</h4>
        <div class="drop-items" id="source-items">
          ${question.state.source.map((item) => `<div class="draggable-item" draggable="true" data-id="${item.id}">${item.texto}</div>`).join("")}
        </div>
      </div>
      ${zonesHtml}
    </div>
    <button class="button-primary" id="verify-drag-button">Verificar</button>
  `;

  container.innerHTML = html;

  const sourceItems = Array.from(container.querySelectorAll(".source-zone .draggable-item"));
  const targetItems = Array.from(container.querySelectorAll(".drop-zone:not(.source-zone) .draggable-item"));
  const allItems = sourceItems.concat(targetItems);

  allItems.forEach((item) => {
    item.addEventListener("dragstart", (event) => {
      event.dataTransfer.setData("text/plain", item.dataset.id);
    });

    item.addEventListener("click", () => {
      const zone = item.closest(".drop-zone");
      const category = zone.dataset.category;
      const itemId = item.dataset.id;
      if (category === "source") {
        question.state.selectedItemId = itemId;
        renderArrastrarSoltar(quiz, question, container);
        return;
      }

      const itemIndex = question.state.targets[category].findIndex((sourceItem) => sourceItem.id === itemId);
      if (itemIndex !== -1) {
        const itemData = question.state.targets[category].splice(itemIndex, 1)[0];
        question.state.source.push(itemData);
        if (question.state.selectedItemId === itemId) {
          question.state.selectedItemId = null;
        }
        renderArrastrarSoltar(quiz, question, container);
      }
    });
  });

  container.querySelectorAll(".drop-zone").forEach((zone) => {
    zone.addEventListener("dragover", (event) => {
      event.preventDefault();
      zone.classList.add("drop-hover");
    });
    zone.addEventListener("dragleave", () => {
      zone.classList.remove("drop-hover");
    });
    zone.addEventListener("drop", (event) => {
      event.preventDefault();
      zone.classList.remove("drop-hover");
      const id = event.dataTransfer.getData("text/plain");
      const itemIndex = question.state.source.findIndex((item) => item.id === id);
      if (itemIndex === -1) return;
      const item = question.state.source.splice(itemIndex, 1)[0];
      if (zone.dataset.category !== "source") {
        question.state.targets[zone.dataset.category].push(item);
      }
      renderArrastrarSoltar(quiz, question, container);
    });

    zone.addEventListener("click", () => {
      if (!question.state.selectedItemId) return;
      if (zone.dataset.category === "source") {
        question.state.selectedItemId = null;
        renderArrastrarSoltar(quiz, question, container);
        return;
      }
      const itemIndex = question.state.source.findIndex((item) => item.id === question.state.selectedItemId);
      if (itemIndex === -1) return;
      const item = question.state.source.splice(itemIndex, 1)[0];
      question.state.targets[zone.dataset.category].push(item);
      question.state.selectedItemId = null;
      renderArrastrarSoltar(quiz, question, container);
    });
  });

  const selectedItemId = question.state.selectedItemId;
  sourceItems.forEach((item) => item.classList.toggle("selected", item.dataset.id === selectedItemId));

  document.getElementById("verify-drag-button").addEventListener("click", () => {
    const isCorrect = question.categorias.every((categoria) => {
      const correctIds = question.respuestas[categoria] || [];
      const chosenIds = question.state.targets[categoria].map((item) => item.id);
      return arraysEqual(correctIds.slice().sort(), chosenIds.slice().sort());
    });
    handleAnswer(quiz, question, question.state, isCorrect);
  });
}

function renderCompletarFrases(quiz, question, container) {
  const blanks = question.texto.split("___");
  if (!question.state) {
    question.state = {
      words: [
        ...question.respuestas.map((texto, index) => ({ id: `correct-${index}`, texto })),
        ...(question.distractores || []).map((texto, index) => ({ id: `distractor-${index}`, texto }))
      ],
      assignments: Array(blanks.length - 1).fill(null),
      selectedWordId: null
    };
  }

  const html = `
    <div class="fill-hint">Toca una palabra y luego el espacio donde corresponde.</div>
    <div class="fill-sentence">
      ${blanks
        .map((fragment, index) => {
          if (index === blanks.length - 1) {
            return `<span>${fragment}</span>`;
          }
          const assigned = question.state.assignments[index];
          return `
            <span>${fragment}</span>
            <span class="drop-blank" data-index="${index}">
              ${assigned ? `<span class="draggable-word" draggable="true" data-id="${assigned.id}">${assigned.texto}</span>` : `<span class="blank-placeholder">Arrastra aquí</span>`}
            </span>
          `;
        })
        .join("")}
    </div>
    <div class="word-bank">
      ${question.state.words
        .filter((word) => !question.state.assignments.some((assigned) => assigned && assigned.id === word.id))
        .map((word) => `
          <button type="button" class="draggable-word button-secondary" draggable="true" data-id="${word.id}">${word.texto}</button>
        `)
        .join("")}
    </div>
    <button class="button-primary" id="verify-fill-button">Verificar frase</button>
  `;

  container.innerHTML = html;

  const wordBank = Array.from(container.querySelectorAll(".draggable-word"));
  const blanksNodes = Array.from(container.querySelectorAll(".drop-blank"));

  wordBank.forEach((word) => {
    word.addEventListener("dragstart", (event) => {
      event.dataTransfer.setData("text/plain", word.dataset.id);
      event.dataTransfer.effectAllowed = "move";
    });
    word.addEventListener("click", () => {
      question.state.selectedWordId = word.dataset.id;
      renderCompletarFrases(quiz, question, container);
    });
  });

  blanksNodes.forEach((blank) => {
    blank.addEventListener("dragover", (event) => {
      event.preventDefault();
      blank.classList.add("drop-hover");
      event.dataTransfer.dropEffect = "move";
    });

    blank.addEventListener("dragleave", () => {
      blank.classList.remove("drop-hover");
    });

    blank.addEventListener("drop", (event) => {
      event.preventDefault();
      blank.classList.remove("drop-hover");
      const wordId = event.dataTransfer.getData("text/plain");
      const word = question.state.words.find((item) => item.id === wordId);
      const index = Number(blank.dataset.index);
      if (!word) return;
      question.state.assignments[index] = word;
      question.state.selectedWordId = null;
      renderCompletarFrases(quiz, question, container);
    });

    blank.addEventListener("click", () => {
      const index = Number(blank.dataset.index);
      if (question.state.selectedWordId) {
        const word = question.state.words.find((item) => item.id === question.state.selectedWordId);
        if (!word) return;
        question.state.assignments[index] = word;
        question.state.selectedWordId = null;
        renderCompletarFrases(quiz, question, container);
      } else {
        if (question.state.assignments[index]) {
          question.state.assignments[index] = null;
          renderCompletarFrases(quiz, question, container);
        }
      }
    });
  });

  const selectedWordId = question.state.selectedWordId;
  wordBank.forEach((word) => {
    word.classList.toggle("selected", word.dataset.id === selectedWordId);
  });

  document.getElementById("verify-fill-button").addEventListener("click", () => {
    const answers = question.state.assignments.map((item) => (item ? item.texto : ""));
    const isCorrect = answers.every((answer, index) => answer.toLowerCase() === question.respuestas[index].toLowerCase());
    handleAnswer(quiz, question, answers, isCorrect);
  });
}

function renderClasificarElementos(quiz, question, container) {
  const html = `
    <div class="category-grid">
      ${question.categorias
        .map(
          (categoria) => `
            <div class="category-bucket" data-category="${categoria}">
              <h4>${categoria}</h4>
              <div class="category-items"></div>
            </div>
          `
        )
        .join("")}
    </div>
    <div class="option-list" id="classify-options">
      ${question.items
        .map((item) => `<button class="option-item button-secondary" data-id="${item.id}">${item.texto}</button>`)
        .join("")}
    </div>
    <button class="button-primary" id="verify-classify-button">Verificar clasificación</button>
  `;

  container.innerHTML = html;
  const selectedItems = {};
  container.querySelectorAll(".option-item").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.id;
      if (selectedItems[id]) {
        delete selectedItems[id];
        button.classList.remove("active");
      } else {
        selectedItems[id] = question.items.find((item) => item.id === id).texto;
        button.classList.add("active");
      }
    });
  });

  question.categorias.forEach((categoria) => {
    const bucket = container.querySelector(`.category-bucket[data-category="${categoria}"] .category-items`);
    const assignButton = document.createElement("button");
    assignButton.className = "button-small";
    assignButton.textContent = `Asignar a ${categoria}`;
    assignButton.addEventListener("click", () => {
      Object.keys(selectedItems).forEach((id) => {
        const item = question.items.find((item) => item.id === id);
        const target = bucket;
        const itemElement = document.createElement("button");
        itemElement.type = "button";
        itemElement.className = "draggable-item assigned-item button-small";
        itemElement.dataset.id = item.id;
        itemElement.textContent = item.texto;
        // Allow returning the item to the options by clicking the assigned element
        itemElement.addEventListener("click", () => {
          const sourceBtn = container.querySelector(`.option-item[data-id="${item.id}"]`);
          if (sourceBtn) {
            sourceBtn.disabled = false;
          }
          itemElement.remove();
        });
        target.appendChild(itemElement);
        const sourceButton = container.querySelector(`.option-item[data-id="${id}"]`);
        if (sourceButton) {
          sourceButton.disabled = true;
          sourceButton.classList.remove("active");
        }
        delete selectedItems[id];
      });
    });
    bucket.parentElement.appendChild(assignButton);
  });

  container.querySelector("#verify-classify-button").addEventListener("click", () => {
    const results = question.categorias.reduce((acc, categoria) => {
      const items = Array.from(container.querySelectorAll(`.category-bucket[data-category="${categoria}"] .draggable-item`)).map((item) => item.dataset.id);
      acc[categoria] = items;
      return acc;
    }, {});
    const isCorrect = question.categorias.every((categoria) => {
      const expected = question.respuestas[categoria] || [];
      return arraysEqual(expected.slice().sort(), results[categoria].slice().sort());
    });
    handleAnswer(quiz, question, results, isCorrect);
  });
}

function renderMiniCaso(quiz, question, container) {
  const html = `
    <p class="hero-copy">${question.caso}</p>
    <div class="option-list">${(question.opciones || [])
      .map((option) => `<button class="option-item button-secondary">${option}</button>`)
      .join("")}</div>
  `;

  container.innerHTML = html;
  const buttons = container.querySelectorAll(".option-item");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.textContent;
      const isCorrect = selected === question.respuestaCorrecta;
      handleAnswer(quiz, question, selected, isCorrect);
    });
  });
}

function handleAnswer(quiz, question, selected, isCorrect) {
  if (isCorrect) {
    quiz.score += 1;
  }
  quiz.userAnswers.push({ pregunta: question.pregunta, seleccion: selected, correcto: isCorrect });
  renderFeedback(quiz, question, isCorrect);
}

function renderFeedback(quiz, question, isCorrect) {
  const explanation = question.explicacion || question.feedback || "Revisa la explicación para mejorar.";
  const questions = getQuizQuestions(quiz);
  contentElement.innerHTML = `
    <section class="card">
      <div class="feedback ${isCorrect ? "correct" : "incorrect"}">
        <h3>${isCorrect ? "¡Bien hecho!" : "Revisa este punto"}</h3>
        <p>${explanation}</p>
      </div>
      <button class="button-primary" id="next-button">${quiz.current + 1 < questions.length ? "Siguiente pregunta" : "Ver resultados"}</button>
    </section>
  `;

  document.getElementById("next-button").addEventListener("click", () => {
    quiz.current += 1;
    if (quiz.current < questions.length) {
      renderQuestion(quiz);
    } else {
      renderFinal(quiz);
    }
  });
}

function renderFinal(quiz) {
  const questions = getQuizQuestions(quiz);
  const percentage = Math.round((quiz.score / questions.length) * 100);
  contentElement.innerHTML = `
    <section class="card final-card">
      <h2>Desafío completado, sigue seguro</h2>
      <p class="hero-copy">Puntaje: ${quiz.score} / ${questions.length}</p>
      <p class="hero-copy">Aciertos: ${percentage}%</p>
      <div class="results-list">
        <li>Correctas: ${quiz.score}</li>
        <li>Incorrectas: ${questions.length - quiz.score}</li>
      </div>
      <button class="button-primary" id="retry-button">Intentar nuevamente</button>
      <button class="button-link" id="share-button">Compartir resultado</button>
      <p class="hero-copy" style="margin-top: 18px;">Más recursos en tu sitio de HSE.</p>
    </section>
  `;

  document.getElementById("retry-button").addEventListener("click", () => startQuiz(quiz));
  document.getElementById("share-button").addEventListener("click", () => {
    const shareText = `Completé el quiz HSE: ${quiz.titulo} y saqué ${percentage}% de aciertos.`;
    if (navigator.share) {
      navigator.share({ text: shareText }).catch(() => {});
    } else {
      prompt("Copia y comparte este resultado:", shareText);
    }
  });
}

function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function shuffleUntilDifferent(array) {
  if (array.length <= 1) return [...array];
  let shuffled = shuffle(array);
  let attempts = 0;
  while (arraysEqual(shuffled, array) && attempts < 20) {
    shuffled = shuffle(array);
    attempts += 1;
  }
  if (arraysEqual(shuffled, array)) {
    return [...array].reverse();
  }
  return shuffled;
}

function arraysEqual(a, b) {
  if (a.length !== b.length) return false;
  return a.every((value, index) => value === b[index]);
}

async function init() {
  const urlQuizId = getUrlQuizId();
  const showList = shouldShowQuizList();

  if (urlQuizId) {
    const quiz = quizCatalog.find((item) => item.id === urlQuizId);
    if (quiz) {
      try {
        await loadQuizScript(quiz.path);
        const loadedQuiz = window.quizData || (typeof quizData !== "undefined" ? quizData : undefined);
        if (!loadedQuiz) {
          throw new Error("quizData no está definido después de cargar el script");
        }
        renderWelcome(loadedQuiz);
        return;
      } catch (error) {
        contentElement.innerHTML = `<section class="card"><p>No se pudo cargar el quiz. ${error.message}</p></section>`;
        return;
      }
    }
  }

  if (!showList) {
    const todayQuiz = getTodayQuiz();
    if (todayQuiz) {
      try {
        await loadQuizScript(todayQuiz.path);
        const loadedQuiz = window.quizData || (typeof quizData !== "undefined" ? quizData : undefined);
        if (!loadedQuiz) {
          throw new Error("quizData no está definido después de cargar el script");
        }
        renderWelcome(loadedQuiz);
        return;
      } catch (error) {
        contentElement.innerHTML = `<section class="card"><p>No se pudo cargar el quiz del día. ${error.message}</p></section>`;
        return;
      }
    }
  }

  renderQuizSelection(showList);
}

init();
