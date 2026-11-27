# Mariel Bayon — Personal Portfolio Website

A modern, responsive personal portfolio website for **Mariel Bayon**, a BSIT student at
**Kabankalan Catholic College Inc.**, Kabankalan City, Negros Occidental.

Built with **HTML5, CSS3, and vanilla JavaScript** — no frameworks, no Bootstrap.

## Features

- Clean, minimalist design with a soft lavender / white / charcoal palette
- Responsive layout for desktop, tablet, and mobile
- Mobile-friendly navigation with hamburger menu
- Smooth scrolling between sections
- Subtle scroll-reveal animations
- Sections: Hero, About, Skills, Projects, Education, Goals, Contact
- Contact form with client-side validation (demo — wire up a backend or email service for real delivery)
- Email and social links are labeled placeholders — replace them with real details

## Folder Structure

```
bayon-project-1/
├── index.html          # Main page with all sections
├── css/
│   └── style.css       # All styles (base, components, responsive)
├── js/
│   └── script.js       # Mobile nav, scroll reveal, footer year
├── assets/
│   └── profile-placeholder.svg   # Profile photo placeholder (replace with real photo)
└── README.md
```

## How to Run Locally

Since this is a static site, you can open `index.html` directly in a browser,
or serve it with any local server:

```bash
# Python
python -m http.server 8000

# PHP (XAMPP)
# Place the folder in htdocs and visit http://localhost/Bayon-project-1
```

## Customization

Everything personal is easy to find:

- **Profile photo:** replace `assets/profile-placeholder.svg` reference in `index.html`
  with your own image in `assets/`
- **Email & social links:** update the Contact section in `index.html`
  (marked with `[ ... ]` placeholders)
- **Education details:** edit course, year level, and address in the Education section
- **About & Goals:** update the text if your plans change
- **Colors:** adjust the CSS variables at the top of `css/style.css`

## GitHub Pages Deployment

This repository is ready for GitHub Pages:

1. Push this folder to a GitHub repository named `bayon-project-1`
2. In the repo, go to **Settings → Pages**
3. Under **Build and deployment**, set the source to **Deploy from a branch**
4. Select the `main` branch and the `/ (root)` folder, then Save
5. Your site will be live at `https://<username>.github.io/bayon-project-1/`

## License

Personal project for academic purposes.
