window.quizData = {
  id: "009",
  titulo: "Clasificar por categoría",
  fecha: "2026-07-03",
  tipo: "clasificar_elementos",
  descripcion: "Ubica cada elemento en su categoría correcta.",
  imagen: "assets/imagenes/confinado.png",
  imagenAlt: "Entrada a espacio confinado con señalización y equipo de seguridad",
  categorias: ["Peligro", "Control"],
  items: [
    { id: "b1", texto: "Superficie resbaladiza" },
    { id: "b2", texto: "Barreras de protección" },
    { id: "b3", texto: "Falta de ventilación" },
  ],
  respuestas: {
    "Peligro": ["b1", "b3"],
    "Control": ["b2"],
  },
  explicacion: "Los peligros son condiciones inseguras; los controles reducen el riesgo.",
};
