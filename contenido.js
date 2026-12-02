/* ============================================================
   CONTENIDO DEL CALENDARIO DE ADVIENTO
   Aquí cambias textos, nombres y archivos. No hace falta tocar index.html.
   ============================================================ */

window.CONFIG = {
  para: "Marti",              // nombre de ella (se usa en varios mensajes)
  cabecera: "PARA MARTI EL AMOR DE MI VIDA",   // texto pequeño sobre el título de la portada
  de: "tu diablillo",            // cómo firmas (aparece al avisar de un vale canjeado)
  anio: 2026,                 // año del calendario (se abre del 1 al 24 de diciembre)

  // Mensaje del día 24. Se muestra cifrado con números (1 = A, 2 = B...).
  mensajeCifrado: "te quiero muchisisisimo",
  // Alfabeto del cifrado. Si prefieres el alfabeto español con Ñ, usa:
  // "abcdefghijklmnñopqrstuvwxyz"
  alfabeto: "abcdefghijklmnopqrstuvwxyz",

  // Día 2: playlist de Spotify.
  // enlace: en Spotify, Compartir > Copiar enlace (debe empezar por https://open.spotify.com/)
  // codigo: opcional, captura del código de Spotify recortada (media/spotify-codigo.png)
  playlist: {
    enlace: "https://open.spotify.com/playlist/6UFV49oq0uaLYeWUoHAuyT",
    codigo: "",
    nota: ""
  },

  // Día 10: puzle digital (pon la foto en media/dia-10.jpg; mejor cuadrada)
  // 'foco' decide qué parte de la foto se ve si no es cuadrada (0 = arriba/izquierda, 1 = abajo/derecha)
  puzle: { src: "media/dia-10.jpg", foco: { x: 0.5, y: 0.3 } },

  // Día 22: cápsula del tiempo
  capsulaApertura: "24 de diciembre de 2027",
  capsulaPreguntas: [
    "¿Cómo te sientes ahora mismo?",
    "¿Qué momento de este año repetirías mil veces?",
    "¿Qué quieres que pase en 2027?",
    "¿Qué le dirías a la Marti de dentro de un año?",
    "¿Qué es lo que no quieres que cambie nunca entre nosotros?"
  ],

  // Día 23: Marti Awards (pon las fotos en la carpeta media/awards/)
  awards: [
    { categoria: "Mejor sonrisa del año", src: "media/awards/sonrisa.jpg" },
    { categoria: "Beso del año", src: "media/awards/beso.jpg" },
    { categoria: "Dormilona del año", src: "media/awards/dormilona.jpg" },
    { categoria: "La más guapa del año", src: "media/awards/guapa.jpg" }
  ]
};

/*
  tipo:
    "regalo"   -> algo físico que se entrega en mano (botón "Ya lo tengo")
    "vale"     -> vale que se puede canjear (botón "Canjear vale")
    "media"    -> foto, vídeo, audio o collage que se muestra en la app
    "especial" -> pantalla propia: capsula | awards | cifrado

  media: { tipo: "imagen" | "video" | "audio", src: "media/..." }
         (si el archivo no existe, la app muestra un aviso amable en su lugar)
*/
window.DIAS = [
  { n: 1,  tipo: "regalo", titulo: "Un dulce para mi bombón",
    texto: "Empezamos el adviento con algo dulce, como tú. Tus snacks favoritos ya están esperando." },

  { n: 2,  tipo: "especial", especial: "playlist", titulo: "Nuestra playlist",
    texto: "Sube el volumen, dale al play y piensa en nosotros." },

  { n: 3,  tipo: "regalo", titulo: "Llavero",
    texto: "Para que lleves un poquito de nosotros a todas partes." },

  { n: 5,  tipo: "regalo", titulo: "Panduche",
    texto: "Una cosita rechonchita que te va a hacer compañía. Cuídalo mucho." },

  { n: 4,  tipo: "vale", titulo: "Peli + cena o comida",
    texto: "Tú eliges la película y tú eliges qué comemos. Yo pongo los mimos y la compañía.",
    boton: "Canjear vale" },

  { n: 6,  tipo: "vale", titulo: "Churros y porras con chocolate",
    texto: "Ticket doble de churros y porras con chocolate. Uno para ti y otro para mí (o los dos para ti).",
    boton: "Canjear ticket" },

  { n: 7,  tipo: "vale", titulo: "Mimos y cosquillas",
    texto: "Vale por una sesión de mimos y cosquillas. Sin prisa.",
    boton: "Canjear vale" },

  { n: 8,  tipo: "vale", titulo: "Tu día, tus reglas",
    texto: "Un día entero en el que se hace lo que tú quieras. Sin discutir y sin peros.",
    boton: "Canjear ticket" },

  { n: 9,  tipo: "regalo", titulo: "Taza panda",
    texto: "Para los desayunos y las tardes de manta: una taza panda para ti." },

  { n: 10, tipo: "especial", especial: "puzle", titulo: "Puzle con foto",
    texto: "Ordena las 16 piezas para descubrir la foto. Toca dos piezas para cambiarlas de sitio, o arrástralas." },

  { n: 11, tipo: "vale", titulo: "Comida en el sitio que elijas",
    texto: "Tú eliges el sitio y yo te invito. Vale por una comida o cena donde más te apetezca.",
    boton: "Canjear ticket" },

  { n: 12, tipo: "vale", titulo: "Noche de juegos",
    texto: "Juegos, snacks y mantita. Prepárate, que voy a por la victoria.",
    boton: "Canjear vale" },

  { n: 13, tipo: "media", titulo: "Collage de nuestros viajes",
    texto: "Todos los sitios en los que hemos sido felices juntos.",
    media: { tipo: "imagen", src: "media/dia-13.jpg" } },

  { n: 14, tipo: "media", titulo: "La foto de febrero",
    texto: "Esa vez que te quedaste dormida encima de mí. Una de mis fotos favoritas.",
    media: { tipo: "imagen", src: "media/dia-14.jpg" } },

  { n: 15, tipo: "vale", titulo: "Una promesa juntos",
    texto: "Un propósito para los dos. Lo pensamos, lo decimos en voz alta y lo cumplimos.",
    boton: "Lo prometemos" },

  { n: 16, tipo: "media", titulo: "Vídeo dedicado",
    texto: "Hecho con cariño y solo para ti. Toca la foto para verlo.",
    // La foto lleva directamente al vídeo de YouTube (no listado).
    media: { tipo: "enlace", src: "media/dia-16.jpg", url: "https://youtu.be/pO-yRA0HXhg", etiqueta: "Ver el vídeo" } },

  { n: 17, tipo: "media", titulo: "Collage de besos",
    texto: "Una colección de nuestros besos, uno detrás de otro.",
    media: { tipo: "imagen", src: "media/dia-17.jpg" } },

  { n: 18, tipo: "vale", titulo: "Sorpresa picante",
    texto: "Esta noche hay sorpresa. No pienso dar pistas.",
    boton: "Canjear vale" },

  { n: 19, tipo: "vale", titulo: "Masaje premium completo",
    texto: "Masaje completo, con crema, música y todo el tiempo del mundo.",
    boton: "Canjear vale" },

  { n: 20, tipo: "vale", titulo: "Una fantasía consensuada",
    texto: "La eliges tú, la hablamos los dos y solo se hace si los dos queremos.",
    boton: "Canjear vale" },

  { n: 21, tipo: "vale", titulo: "Mimos por todos lados",
    texto: "Mimos de la cabeza a los pies, por todos lados y sin límite de tiempo.",
    boton: "Canjear vale" },

  { n: 22, tipo: "especial", especial: "capsula", titulo: "Cápsula del tiempo",
    texto: "Responde a cinco preguntas, séllalas y las abriremos dentro de un año." },

  { n: 23, tipo: "especial", especial: "awards", titulo: "Marti Awards",
    texto: "La gala del año. Los premios van para…" },

  { n: 24, tipo: "especial", especial: "cifrado", titulo: "Mensaje secreto",
    texto: "Último regalo. Descifra el mensaje para saber lo que te quiero decir." }
];
