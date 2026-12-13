# Mehra & Associates — Law Firm Website

A responsive, single-page website for a firm of advocates and associates. Plain HTML, CSS and JavaScript — no build step.

## Features
- Fully responsive (desktop, tablet, mobile) with slide-in mobile menu
- Bar Council of India disclaimer popup (remembered after "I Agree")
- Sections: Hero, About, Practice Areas, Team, Approach, FAQ, Contact
- Contact form with client-side validation
- Scroll reveal animations (respects reduced-motion), sticky header, back-to-top button

## Structure
```
index.html
assets/
  styles.css
  script.js
```

## Run locally
Open `index.html` in a browser, or:
```bash
python3 -m http.server 8000
```

## Customise
- Firm name, address, phone, email and team members: edit `index.html` (all placeholder content).
- Colours and fonts: CSS variables at the top of `assets/styles.css`.
- Contact form: no backend is connected. Point the form at Formspree, Web3Forms or your own API to receive enquiries.

## Deploy on GitHub Pages
Repository → Settings → Pages → Source: `main` branch, `/ (root)`.
