# Rohhan Wilbur Callejo Portfolio

A responsive, app-style one-screen portfolio built with HTML5, CSS3, and vanilla JavaScript.

## Run locally

Open `index.html` directly in a browser, or run a static server from this project folder:

```powershell
py -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project structure

```text
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   ├── icons/
│   └── resume/
├── README.md
└── .gitignore
```

## Customize

- Update personal details in `index.html` and `js/script.js`.
- Update projects in the `projects` array in `js/script.js`.
- Replace placeholder resume content in `assets/resume/Rohhan-Callejo-Resume.txt`.
- Replace placeholder social and contact links before deployment.
- The contact form validates input locally. Connect Formspree, EmailJS, or a backend endpoint to deliver messages.

## GitHub

Create a repository and run:

```bash
git init
git add .
git commit -m "Initial portfolio website"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

## Vercel

Import the GitHub repository in Vercel, keep framework preset on Other/static, use the project root as output directory, and deploy. Pushing later commits to the `main` branch will trigger automatic deployments.
