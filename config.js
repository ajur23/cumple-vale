/* ==========================================================
   CONFIGURACIÓN DE LA INVITACIÓN  ·  edita SOLO este archivo
   ========================================================== */
window.INVITACION = {

  /* ---------- Quién cumple ---------- */
  nombre: "Valentina",
  edad: 1,
  tituloPortada: "Mi cumpleaños",
  fotoPortada: "assets/img/valentina11.jpeg",
  fotoContador: "assets/img/valentina1.jpeg",

  /* ---------- Fecha y hora ---------- */
  fechaISO: "2026-12-19T15:30:00-04:00",
  zonaHoraria: "America/La_Paz",
  fechaLarga: "19 de Diciembre",
  horaTexto: "3:30 pm",

  /* ---------- Mensaje y mimo ---------- */
  mensaje: [
    "Estoy muy emocionada porque <strong>¡voy a cumplir MI PRIMER AÑITO!</strong>",
    "Y quiero celebrar este día tan especial contigo, así que ven a jugar y divertirnos."
  ],
  mimo: "Si ki-ki-kieres mimarme no olvides traerme un regalito",

  /* ---------- Ubicación ---------- */
  lugar: {
    nombre: "",
    direccion: "Salón calle hernandez #130, frente a la iglesia San Juan",
    referencia: "",
    mapsUrl: "https://maps.app.goo.gl/nvbgNZUmu26zcaGbA",
    lat: null,
    lng: null,
    textoBoton: "Ver cómo llegar"
  },

  /* ---------- Imágenes de personajes y granja ---------- */
  animalesImg: {
    caballo: "assets/img/caballo.png",
    chanchita: "assets/img/chanchita.png",
    bartolito: "assets/img/bartolito.png",
    periquito: "assets/img/periquito.png",
    vacaLola: "assets/img/vaca-lola.png",
    patito: "assets/img/patito.png",
    granero: "assets/img/granero.png",
    personajesFinal: "assets/img/personajes-final.png"
  },

  /* ---------- Canción de Bartolito ---------- */
  cancion: {
    titulo: "Bartolito el Gallo",
    archivo: "assets/audio/bartolito.mp3",
    volumenInicial: 0.7,
    repetir: true,
    avisoSinArchivo: "¡Ups! No se pudo reproducir la canción (revisa assets/audio/bartolito.mp3)",
    avisoCargando: "Cargando la canción de Bartolito…"
  },

  /* ---------- Fotos de Valentina ---------- */
  fotos: [
    { src: "assets/img/valentina12.jpeg", leyenda: "Mi Familia" },
    { src: "assets/img/valentina2.jpeg", leyenda: "Mi sonrisa" },
    { src: "assets/img/valentina3.jpeg", leyenda: "Jugando" },
    { src: "assets/img/valentina4.jpeg", leyenda: "Dia mojado" },
    { src: "assets/img/valentina5.jpeg", leyenda: "¡Comiendo!" }
  ]
};
