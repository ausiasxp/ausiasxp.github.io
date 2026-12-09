
// =====================================
// UN DIBUJO AL DÍA
// Banco de palabras e imágenes
// =====================================

const words = [
  {
    word: "Girasol",
    description: "Una flor grande y luminosa que sigue la dirección del sol.",
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1400&q=85"
  },
  {
    word: "Gato",
    description: "Un animal curioso, independiente y lleno de personalidad.",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1400&q=85"
  },
  {
    word: "Montaña",
    description: "Una enorme formación natural que se eleva sobre el paisaje.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=85"
  },
  {
    word: "Mariposa",
    description: "Un insecto de alas delicadas y colores sorprendentes.",
    image: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?auto=format&fit=crop&w=1400&q=85"
  },
  {
    word: "Café",
    description: "Una taza caliente, una pausa y un momento de tranquilidad.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=85"
  },
  {
    word: "Bosque",
    description: "Un lugar lleno de árboles, sombras y pequeños secretos.",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1400&q=85"
  },
  {
    word: "Bicicleta",
    description: "Dos ruedas, movimiento y libertad para explorar.",
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1400&q=85"
  },
  {
    word: "Océano",
    description: "Una inmensa extensión de agua que esconde un mundo entero.",
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1400&q=85"
  },
  {
    word: "Seta",
    description: "Una pequeña forma de vida que aparece entre la humedad del bosque.",
    image: "https://images.unsplash.com/photo-1504545102780-26774c1bb073?auto=format&fit=crop&w=1400&q=85"
  },
  {
    word: "Ventana",
    description: "Un pequeño marco que conecta el interior con el mundo exterior.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85"
  },
  {
    word: "Perro",
    description: "Un compañero fiel que convierte cualquier paseo en una aventura.",
    image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1400&q=85"
  },
  {
    word: "Luna",
    description: "Nuestro satélite natural, que ilumina las noches.",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1400&q=85"
  },
  {
    word: "Rosa",
    description: "Una flor de pétalos delicados y espinas protectoras.",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1400&q=85"
  },
  {
    word: "Montaña rusa",
    description: "Una atracción llena de curvas, velocidad y emoción.",
    image: "https://images.unsplash.com/photo-1513883049090-d0b7439799bf?auto=format&fit=crop&w=1400&q=85"
  },
  {
    word: "Libro",
    description: "Un objeto capaz de abrir puertas a mundos imaginarios.",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1400&q=85"
  },
  {
    word: "Faro",
    description: "Una torre luminosa que guía a los barcos durante la noche.",
    image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1400&q=85"
  },
  {
    word: "Piña",
    description: "Una fruta tropical con una corona de hojas puntiagudas.",
    image: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=1400&q=85"
  },
  {
    word: "Piano",
    description: "Un instrumento de teclas capaz de crear melodías.",
    image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&w=1400&q=85"
  },
  {
    word: "Nube",
    description: "Una masa de pequeñas gotas de agua suspendida en el cielo.",
    image: "https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=1400&q=85"
  },
  {
    word: "Tortuga",
    description: "Un animal tranquilo que lleva su propia casa a cuestas.",
    image: "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=1400&q=85"
  }
];

// =====================================
// ELEMENTOS DE LA PÁGINA
// =====================================

const wordElement = document.getElementById("word");
const descriptionElement = document.getElementById("description");
const imageElement = document.getElementById("reference-image");
const dateElement = document.getElementById("date");

const randomButton = document.getElementById("random-button");
const todayButton = document.getElementById("today-button");

// =====================================
// FECHA
// =====================================

function getTodayKey() {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatDate() {
  const now = new Date();

  return now.toLocaleDateString("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

// =====================================
// ELEGIR LA PALABRA DEL DÍA
// =====================================

function getDailyWord() {
  const today = getTodayKey();
  const [year, month, day] = today.split("-").map(Number);

  // Número de días transcurridos desde una fecha fija.
  const dayNumber = Math.floor(
    Date.UTC(year, month - 1, day) / 86400000
  );

  const index = dayNumber % words.length;

  return words[index];
}

// =====================================
// MOSTRAR UNA PALABRA
// =====================================

function showWord(item) {
  wordElement.textContent = item.word;
  descriptionElement.textContent = item.description;

  imageElement.style.opacity = "0";

  imageElement.onload = () => {
    imageElement.style.opacity = "1";
  };

  imageElement.onerror = () => {
    imageElement.style.opacity = "1";
    imageElement.alt = "No se pudo cargar la imagen de referencia.";
  };

  imageElement.alt = `Imagen de referencia para dibujar: ${item.word}`;
  imageElement.src = item.image;
}

// =====================================
// OTRA PALABRA ALEATORIA
// =====================================

function showRandomWord() {
  let randomIndex;

  do {
    randomIndex = Math.floor(Math.random() * words.length);
  } while (words[randomIndex].word === wordElement.textContent);

  showWord(words[randomIndex]);

  dateElement.textContent = "RETO ALEATORIO";
}

// =====================================
// VOLVER A LA PALABRA DEL DÍA
// =====================================

function showTodayWord() {
  dateElement.textContent = formatDate();
  showWord(getDailyWord());
}

// =====================================
// BOTONES
// =====================================

randomButton.addEventListener("click", showRandomWord);
todayButton.addEventListener("click", showTodayWord);

// =====================================
// INICIAR PÁGINA
// =====================================

showTodayWord();
