## 🎄 CALENDRIER DE L'AVENT INTERACTIF

![Design preview for the project](./img/preview.png)

## 🚀 Le challenge

Un calendrier de l'Avent festif et responsive réalisé en **HTML5**, **CSS3** et **JavaScript (ES6+)** vanilla, sans aucune bibliothèque ni framework externe.

## ✨ Fonctionnalités

- **24 cases interactives** avec ouverture et fermeture au clic grâce à une animation de rotation 3D (`perspective` et `rotateY`).
- **Sauvegarde automatique** des cases ouvertes dans le navigateur via `localStorage`.
- **Bouton « Tout refermer »** permettant de réinitialiser le calendrier en un clic.
- **Design responsive** basé sur CSS Grid (`auto-fit` et `minmax`) s'adaptant aux écrans d'ordinateurs, tablettes et smartphones.
- **Code JavaScript moderne** structuré avec des fonctions fléchées (`=>`).

## 📸 Démonstration

Lien vers le projet : https://aperbet56.github.io/calendrier_de_l_avent/

## 🛠️ Projet développé avec

- Utilisation des balises sémantiques HTML5
- CSS3
- Flexbox
- Grid
- Variables CSS
- Animations CSS (transition)
- Position absolute et relative
- Utilisation d'un normaliseur : le fichier normalize.css
- Page web responsive
- Commentaires HTML
- Commentaires CSS
- Importation des polices "Montserrat" et "Mountains of Christmas"
- JavaScript
- Code JavaScript commenté
- addEventListener
- localStorage

## 📂 Structure du projet

```text
calendrier_de_l_avent/
│
├── index.html          # Page principale du site
├── normalize.css       # Fichier normalize.css
├── style.css           # Styles, variables CSS, grille responsive et animations
├── script.js           # Génération dynamique des cases, gestion des clics et localStorage
│
├── img/                # favicon et prewiews
│
└── README.md           # Fichier de documentation du projet
```

## 🎨 Personnalisation

Pour modifier les textes ou les emojis des surprises, ouvrez le fichier `script.js` et éditez le tableau `surprises` :

```javascript
const surprises = [
  { day: 1, emoji: "🎄", text: "Votre message personnalisé ici !" },
  // ...
];
```

Pour ajuster la palette de couleurs, modifiez les variables au début du fichier `style.css` :

```css
:root {
  --bg-dark: #0f291e;
  --green-pine: #1b4332;
  --red-bordeaux: #800f2f;
  --gold: #d4af37;
}
```

## 📝 Licence

Projet libre d'utilisation et de modification à des fins personnelles ou éducatives. Joyeuses fêtes ! 🎅✨
