# 🖼 Expanding Gallery

A horizontal image gallery where clicking a panel smoothly expands it and reveals its title and description. On mobile it becomes a vertical accordion.

![Expanding Gallery screenshot](screenshot.png)

## ✨ Features
- Click a panel to expand it with a smooth flex transition
- Vertical titles on collapsed panels
- Description slides in on the active panel
- Shine sweep on expansion
- Stacks vertically on small screens

## 🛠 Tech Stack
- HTML5, CSS3 (flex transitions, `writing-mode`, media queries)
- Vanilla JavaScript (event delegation)

## 🚀 How to Run
Open `index.html`. The images are loaded from Unsplash, so you need an internet connection to see them. If images do not load, the panels show a solid colour background.

## ✏️ Customise
Replace the `img` URLs in the `items` array with your own images.

## 📂 Structure
```
26-expanding-gallery/
├── index.html
├── README.md
└── screenshot.png
```

## 🧠 What You Learn
- Animating `flex` to create layout transitions
- Vertical text with `writing-mode`
- Responsive layout switch with media queries
