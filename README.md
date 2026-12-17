# Studentenhilfe Saar – Learning Platform for New Students

A responsive website that helps new students at **htw saar** understand difficult subjects through learning materials, explanations and study tips. Built as a team project for the course *Internet Technology*.

**🔗 Live demo:** https://msuleimann.github.io/studentenhilfe-saar/

![Home page](docs/screenshot-home.png)

## Features

- **Course overview** for the Applied Computer Science programme at htw saar, loaded from JSON data
- **Filter and search** courses by department, semester or name
- **Expandable course details** with learning materials and study tips
- **Contact form** with input validation, confirmation message and reset
- **FAQ section** and team presentation
- **Fully responsive** layout for desktop, tablet and mobile

![Course page with filters](docs/screenshot-courses.png)

## Tech stack

HTML5 · CSS3 · JavaScript (vanilla, no frameworks)

## Project structure

```
├── index.html          start page with project and team introduction
├── pages/
│   ├── courses.html    course overview with filter and search
│   └── contact.html    contact form and FAQ
├── css/                styles (layout, responsive design, team cards)
├── js/
│   ├── main.js         navigation, course details, form validation
│   └── htw_courses.js  loads and filters the course data
├── htw_courses.json    course data for Applied Computer Science
└── images/             hero background and team photos
```

## Run locally

No build step needed: open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Team

- **M. Ata Suleiman** – project lead & frontend developer
- Mofadal Almanari – project lead & content manager
- Sherwan Diko – UI/UX designer & content manager
- Yahya Elshekh Selo – frontend developer & tester
