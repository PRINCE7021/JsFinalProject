# ShopSearch — Product Filter Engine

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla_ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

**ShopSearch** is a responsive client-side product discovery and filtering web application built with vanilla **HTML**, **CSS**, and **JavaScript** (BTech CSE 2025–29 · ITM Skills University). It lets users search products in real time, combine category, price ceiling, and rating filters, sort results dynamically, and reset controls cleanly.

- **Repository:** [https://github.com/PRINCE7021/JsFinalProject](https://github.com/PRINCE7021/JsFinalProject)

---

## Features

- **Instant Keyword Search with Match Highlighting**
  - Filters products on every keystroke (`input` event), trims surrounding whitespace, highlights matched terms using `<mark>`, and clears cleanly when pressing `Escape`.
  - Safely escapes regex metacharacters (`[`, `(`, `*`, `\`, etc.) and HTML entities before rendering.
- **Multi-Criteria Filtering Pipeline**
  - **Category Filter:** `All Categories`, `Electronics`, `Books`, `Clothing`, and `Sports`.
  - **Max Price Range Slider:** Adjustable from `₹500` to `₹80,000` in `₹500` increments with live INR formatting (`en-IN`).
  - **Minimum Rating Filter:** `Any Rating`, `3★ and above`, `4★ and above`, and `4.5★ and above`.
- **Dynamic Sorting**
  - Sort filtered products by `Default`, `Price: Low to High`, `Price: High to Low`, `Name: A to Z`, or `Best Rating First` without mutating the source dataset.
- **One-Click Reset & Reload Sync**
  - `↺ Reset` restores all controls and state to defaults; startup state sync ensures DOM inputs, price label, and rendered results stay aligned across browser refreshes.
- **Responsive UI & Empty State**
  - Auto-filling CSS Grid layout (`2` columns on small screens, `1` column under `400px`), live result count (`1 product` / `N products`), empty-state fallback, and a sticky footer.

---

## Built-in Product Dataset

Defined in [`script.js`](script.js):

| Product | Category | Price (INR) | Rating | Image |
| :--- | :--- | :---: | :---: | :--- |
| Wireless Earbuds | Electronics | ₹4,999 | 4.3 | `buds.png` |
| Iphone 17 | Electronics | ₹59,999 | 4.6 | `phone.png` |
| Smart Watch | Electronics | ₹12,999 | 4.1 | `watch.png` |
| Bluetooth Speaker | Electronics | ₹2,999 | 3.9 | `speaker.png` |
| JavaScript Guide | Books | ₹599 | 4.6 | `jsbook.png` |
| Running Shoes | Sports | ₹3,499 | 4.2 | `shoes.png` |
| Cricket Bat | Sports | ₹1,799 | 4.0 | `bat.png` |
| Football | Sports | ₹799 | 3.9 | `football.png` |

---

## Project Structure

```text
JsFinalProject/
├── documentation/
│   ├── Final Project html,css,java.pptx   # Project presentation slides
│   └── HTML,CSS,JAVA REPORT.pdf           # Academic project report
├── bat.png                                # Product images
├── buds.png
├── football.png
├── Image.png
├── jsbook.png
├── phone.png
├── shoes.png
├── speaker.png
├── watch.png
├── index.html                             # Page markup and filter controls
├── style.css                              # Responsive grid, card styling, sticky footer
├── script.js                              # Dataset, filter/sort pipeline, DOM rendering
└── README.md
```

---

## Getting Started

No build tools or external dependencies are required.

```bash
# 1. Clone the repository
git clone https://github.com/PRINCE7021/JsFinalProject.git
cd JsFinalProject

# 2. Option A: Open index.html directly in your browser
#    Option B: Serve locally over HTTP
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

---

## Documentation

- Project Report: [`documentation/HTML,CSS,JAVA REPORT.pdf`](documentation/HTML%2CCSS%2CJAVA%20REPORT.pdf)
- Presentation Deck: [`documentation/Final Project html,css,java.pptx`](documentation/Final%20Project%20html%2Ccss%2Cjava.pptx)

---

## Author

**Prince Singh** — [@PRINCE7021](https://github.com/PRINCE7021)
