# Pushpak Gaidhane — Developer Portfolio

Personal developer portfolio built with **React**, **Vite**, **CSS**, **Framer Motion**, and **Lucide React**.

## Project Structure

```text
MyPortfolio/
├── public/
│   ├── favicon.svg
│   ├── resume.pdf
│   └── images/
│       ├── pushpak-profile.jpg
│       └── pushpak-full.jpg
├── src/
│   ├── components/         # Navbar, Footer, ProjectCard, SectionHeader, BackToTop, SocialIcons
│   ├── data/               # Editable portfolio content (profile.js, projects.js, skills.js, certifications.js)
│   ├── sections/           # Hero, About, Skills, Projects, Experience, Education, Certifications, Contact
│   ├── styles/             # Design tokens and global CSS
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

## Local Development (VS Code)

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

> **Windows PowerShell note:** If PowerShell execution policy blocks `npm.ps1`, use `npm.cmd install` and `npm.cmd run dev` (or run `npm` from Command Prompt / Git Bash).

Create and preview a production build locally:

```bash
npm run build
npm run preview
```

## Deploying to Vercel

This project includes [`vercel.json`](./vercel.json) configured for **Vite + React** with SPA fallback routing and direct serving for static assets (`/images/*`, `/resume.pdf`, `/favicon.svg`).

### Build Settings

| Setting | Value |
| --- | --- |
| Framework Preset | `Vite` |
| Install Command | `npm install` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Production Branch | `main` |

### Step 1: Push Project to GitHub

Initialize Git (if not already initialized), commit your project, and push to your `main` branch on GitHub:

```bash
git init
git branch -M main
git add .
git commit -m "Initial portfolio ready for Vercel deployment"
git remote add origin https://github.com/pushpakgaidhane294/<your-repo-name>.git
git push -u origin main
```

### Step 2: Connect GitHub Repository to Vercel

1. Sign in to [Vercel](https://vercel.com) with your GitHub account.
2. Click **Add New... → Project** and import your GitHub repository.
3. Confirm the build settings (`Vite`, `npm install`, `npm run build`, `dist`).
4. Click **Deploy**.

### Step 3: Verify Automatic `main` Branch Deployments

- In your Vercel project go to **Settings → Git**.
- Confirm **Production Branch** is set to `main`.
- Every push or merge to `main` will now trigger an automatic production deployment, and pull requests will generate preview deployments.
