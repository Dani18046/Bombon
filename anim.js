// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Ever since I met you...", time: 15 },
  { text: "I found someone special", time: 18 },
  { text: "Someone sincere, genuine and beautiful", time: 27 },
  { text: "I fell deeply in love with you,", time: 32 },
  { text: "I love your smile, your eyes...", time: 33 },
  { text: "Your heart, your beautiful soul", time: 41 },
  { text: "Thank you for being you", time: 47 },
  { text: "I never thought I'd love someone", time: 54 },
  { text: "from so far away", time: 59 },
  { text: "But distance could never change my feelings", time: 67 },
  { text: "because you are the love of my life.", time: 72 },
  { text: "And I would choose you again and again", time: 78 },
  { text: "No matter how far you are", time: 83 },
  { text: "My heart will always find its way to you", time: 91 },
  { text: "I miss your presence every day", time: 97 },
  { text: "I miss your voice, your smile...", time: 104 },
  { text: "I miss simply having you near", time: 108 },
  { text: "But I hold on to every moment with you", time: 144 },
  { text: "Every memory, every laugh, every word", time: 148 },
  { text: "Because you mean more than you know", time: 153 },
  { text: "And someday, these miles will disappear", time: 158 },
  { text: "I'll finally hold you in my arms", time: 164 },
  { text: "And I'll never want to let you go", time: 169 },
  { text: "Until then, I'll keep loving you from here", time: 176 },
  { text: "I'll keep choosing you, every single day", time: 183 },
  { text: "No distance can change what you mean to me", time: 188 },
  { text: "Forever yours🩷.", time: 195 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);