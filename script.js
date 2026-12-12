// Cases du calendrier de l'avent stockées dans la constante surprises
const surprises = [
  { day: 1, emoji: "🎄", text: "Que fait un sapin en colère ? Il aiguille !" },
  {
    day: 2,
    emoji: "☕",
    text: "Bon pour un chocolat chaud avec supplément guimauves.",
  },
  {
    day: 3,
    emoji: "⛄",
    text: "Le sport préféré des bonhommes de neige ? Le ski nautique !",
  },
  {
    day: 4,
    emoji: "🍪",
    text: "En décembre, les sablés comptent comme un petit-déjeuner équilibré.",
  },
  {
    day: 5,
    emoji: "🦌",
    text: "Rudolphe a le nez rouge parce qu'il a oublié son écharpe !",
  },
  {
    day: 6,
    emoji: "✨",
    text: "Que cette journée brille autant que les guirlandes du salon.",
  },
  {
    day: 7,
    emoji: "🎅",
    text: "Pourquoi le Père Noël rit-il toujours ? Il a de la joie plein la hotte !",
  },
  {
    day: 8,
    emoji: "🧣",
    text: "Mission du jour : enfiler ses chaussettes les plus douillettes.",
  },
  {
    day: 9,
    emoji: "🎶",
    text: "Alerte météo : Mariah Carey approche à grands pas...",
  },
  { day: 10, emoji: "❄️", text: "Chaque flocon est unique, tout comme toi !" },
  {
    day: 11,
    emoji: "🧦",
    text: "N'oublie pas d'accrocher ta chaussette près de la cheminée !",
  },
  {
    day: 12,
    emoji: "🌟",
    text: "Déjà la moitié du chemin avant le grand soir !",
  },
  {
    day: 13,
    emoji: "🎬",
    text: "Soirée idéale pour revoir « Maman, j'ai raté l'avion ».",
  },
  {
    day: 14,
    emoji: "🕯️",
    text: "Allume une bougie parfumée à la cannelle et détends-toi.",
  },
  {
    day: 15,
    emoji: "🧝",
    text: "Les lutins travaillent à plein régime à l'atelier du Pôle Nord !",
  },
  {
    day: 16,
    emoji: "🍊",
    text: "L'odeur des clémentines annonce officiellement l'hiver.",
  },
  {
    day: 17,
    emoji: "🧸",
    text: "Fais un câlin à quelqu'un que tu aimes aujourd'hui.",
  },
  {
    day: 18,
    emoji: "🛷",
    text: "Le traîneau est prêt, le contrôle technique est validé !",
  },
  {
    day: 19,
    emoji: "🔔",
    text: "Vive le vent, vive le vent, vive le vent d'hiver !",
  },
  { day: 20, emoji: "✉️", text: "As-tu bien envoyé ta lettre au Père Noël ?" },
  {
    day: 21,
    emoji: "🍫",
    text: "Pas de culpabilité sur les papillotes : c'est la saison !",
  },
  {
    day: 22,
    emoji: "🎀",
    text: "Dernière ligne droite pour emballer les paquets cadeaux !",
  },
  {
    day: 23,
    emoji: "🥛",
    text: "Prépare un verre de lait et des biscuits pour demain soir.",
  },
  {
    day: 24,
    emoji: "🎁🎄🎅",
    text: "C'est le grand soir ! Joyeux Réveillon et merveilleux Noël à toi !",
    special: true,
  },
];

// Récupération des éléments HTML5
const calendarGrid = document.querySelector("#calendar__grid");
const resetBtn = document.querySelector("#reset__btn");
const storageKey = "advent_calendar_opened_doors";

// Initialisation du localStorage
let openedDoors = JSON.parse(localStorage.getItem(storageKey)) || [];

// Déclaration de la fonction saveState qui va permettre de sauvegarder l'état actuel du calendrier dans le navigateur
const saveState = () => {
  localStorage.setItem(storageKey, JSON.stringify(openedDoors));
};

// Déclaration de la fonction toggleDoor qui va permettre de gérer le clic sur la case
const toggleDoor = (doorElement, dayNumber) => {
  const isOpen = doorElement.classList.toggle("is__open");

  openedDoors = isOpen
    ? [...new Set([...openedDoors, dayNumber])] // Ajoute le jour sans doublon
    : openedDoors.filter((day) => day !== dayNumber); // Retire le jour

  // Appel de la fonction saveState()
  saveState();
};

// Déclaration de la fonction createDoorElement qui va permettre de créer les cases du calendrier
const createDoorElement = (item) => {
  const doorContainer = document.createElement("div");
  doorContainer.classList.add("door__container");

  if (item.special) doorContainer.classList.add("door__special");
  if (openedDoors.includes(item.day)) doorContainer.classList.add("is__open");

  doorContainer.innerHTML = `
      <div class="door__front">
        <span class="door__number">${item.day}</span>
      </div>
      <div class="door__back">
        <span class="surprise__emoji">${item.emoji}</span>
        <p class="surprise__text">${item.text}</p>
      </div>
    `;

  // Ecoute de l'événement "click" sur la div
  doorContainer.addEventListener("click", () =>
    // Appel de la fonction toggleDoor
    toggleDoor(doorContainer, item.day)
  );

  return doorContainer;
};

// Déclaration de la fonction renderCalendar qui va permettre l'affichage du calendrier et sa réinitialisation
const renderCalendar = () => {
  calendarGrid.innerHTML = "";
  // Pour chaque surprise
  surprises.forEach(
    (surprise) => calendarGrid.appendChild(createDoorElement(surprise)) // Appel de la fonction createDoorElement(surprise)
  );
};

// Déclaration de la fonction resetAllDoors qui va permettre de refermer toutes les portes
const resetAllDoors = () => {
  openedDoors = []; // tableau vide
  // Appel de la fonction saveState()
  saveState();
  document
    .querySelectorAll(".door__container")
    .forEach((door) => door.classList.remove("is__open")); // retrait de la classe is-open
};

// Ecoute de l'événement "click" sur le bouton "reset" et appel de la fonction restAllDoors
resetBtn.addEventListener("click", resetAllDoors);

// Appel de la fonction renderCalendar()
renderCalendar();
