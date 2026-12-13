# Muhammad Saqlain | Personal Portfolio

Web Engineering Lab, Assignment 1. A standalone portfolio built with plain HTML5, CSS3, Bootstrap 5 and vanilla JavaScript.

## Structure

```
portfolio/
├── index.html
├── css/style.css
├── js/script.js
├── vendor/                   <- Bootstrap 5.3.3 + Bootstrap Icons 1.11.3 (local copies)
├── images/
│   ├── my_photo.png          <- add your photograph here
│   └── project-images/       <- optional project screenshots
└── README.md
```

## Run

Open `index.html` directly in a browser. No build step or server is needed.
Bootstrap and Bootstrap Icons are bundled in `vendor/`, so the site works offline. Google Fonts load from the web when online and fall back to system fonts otherwise.

## Add your photo

Place your photograph at `images/my_photo.png`. Until it exists, the hero shows your initials instead.

## Adding contact links

The Contact section links to the existing portfolio. To add email, GitHub or LinkedIn, replace the commented block in `index.html` (inside `#contact`) with your real links.

## Features

- Responsive Bootstrap 5 layout (mobile, tablet, desktop)
- Smooth scrolling, active nav highlighting, mobile menu
- Scroll-reveal animations and hover effects
- Filterable project cards
- Light / dark theme toggle (remembered in the browser)
- Back-to-top button

## Technologies

HTML5, CSS3, Bootstrap 5.3, Bootstrap Icons, vanilla JavaScript.
