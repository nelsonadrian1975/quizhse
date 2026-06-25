window.quizData = {
  id: "002-espacios-confinados",
  titulo: "Ingreso Seguro a Espacios Confinados",
  fecha: "2026-06-24",
  tipo: "opcion_multiple",
  descripcion: "Pon a prueba tus conocimientos sobre el ingreso seguro a espacios confinados en operaciones de perforación.",
  duracion: "2 minutos",
  nivel: "Intermedio",
  icono: "🛢️",
  imagen: "assets/imagenes/confinado-2.png",
  imagenAlt: "Acceso a un espacio confinado (confinado-2)",
  preguntas: [
    {
      pregunta: "Antes de ingresar a un espacio confinado, ¿qué acción es obligatoria?",
      opciones: [
        "Revisar únicamente el estado de las herramientas.",
        "Esperar a que otro trabajador ingrese primero.",
        "Contar con un Permiso de Trabajo autorizado y verificar las condiciones del ingreso.",
        "Utilizar solamente casco y guantes."
      ],
      respuestaCorrecta: "Contar con un Permiso de Trabajo autorizado y verificar las condiciones del ingreso.",
      explicacion: "Todo ingreso a un espacio confinado requiere un Permiso de Trabajo vigente, una evaluación de riesgos y la implementación de controles antes de autorizar el ingreso."
    },
    {
      pregunta: "¿Por qué debe monitorearse la atmósfera antes y durante el ingreso?",
      opciones: [
        "Para verificar únicamente la temperatura.",
        "Para detectar niveles peligrosos de oxígeno, gases inflamables y sustancias tóxicas.",
        "Solo para comprobar que exista iluminación.",
        "Para medir el ruido del área."
      ],
      respuestaCorrecta: "Para detectar niveles peligrosos de oxígeno, gases inflamables y sustancias tóxicas.",
      explicacion: "Una atmósfera peligrosa puede provocar intoxicación, explosión o asfixia. El monitoreo continuo permite detectar cambios antes de que representen un riesgo para el personal."
    },
    {
      pregunta: "¿Cuál es la función principal del vigía durante un trabajo en espacio confinado?",
      opciones: [
        "Ingresar al espacio cuando el trabajador necesite ayuda.",
        "Permanecer fuera del espacio, mantener comunicación y activar el plan de emergencia si es necesario.",
        "Realizar el trabajo desde el exterior.",
        "Supervisar únicamente el uso del EPP."
      ],
      respuestaCorrecta: "Permanecer fuera del espacio, mantener comunicación y activar el plan de emergencia si es necesario.",
      explicacion: "El vigía nunca debe ingresar al espacio para realizar un rescate improvisado. Su función es mantener comunicación constante, controlar el acceso y activar el procedimiento de emergencia."
    }
  ],
  mensajesFinal: {
    perfect: "¡Excelente! Un ingreso seguro comienza antes de entrar al espacio confinado.",
    good: "Buen trabajo. Recuerda que el monitoreo atmosférico y el vigía son controles fundamentales.",
    poor: "Repasa los requisitos para ingresar a un espacio confinado. Una preparación adecuada puede salvar vidas."
  }
};
