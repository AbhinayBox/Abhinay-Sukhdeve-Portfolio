# Abhinay Sukhdeve — Portfolio Website

A sleek, dark-themed developer portfolio built with **React + Vite + Tailwind CSS**.

## Features
- Animated hero with typing effect and floating tech badges
- Sections: About, Skills, Experience, Projects, Achievements, Contact
- Custom animated cursor (hides on mobile)
- Framer Motion scroll-triggered animations
- Fully responsive (mobile, tablet, desktop)
- Dark theme with orange accent (#FF4D00)
- Google Fonts: Syne + DM Sans + JetBrains Mono

---

## How to Launch (Development)

### Step 1 — Install Node.js
Download and install Node.js v18+ from: https://nodejs.org

### Step 2 — Open terminal in project folder
```bash
cd abhinay-portfolio
```

### Step 3 — Install dependencies
```bash
npm install
```

### Step 4 — Start dev server
```bash
npm run dev
```

Open your browser at: **http://localhost:5173**

---

## Build for Production

```bash
npm run build
npm run preview   # preview the production build locally
```

---

## Project Structure

```
abhinay-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── Achievements.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── Cursor.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

---

## Customization

| What | File |
|------|------|
| Name / bio / hero text | src/components/Hero.jsx |
| About section text | src/components/About.jsx |
| Skills list | src/components/Skills.jsx |
| Work experience | src/components/Experience.jsx |
| Projects (add GitHub links) | src/components/Projects.jsx |
| Contact links | src/components/Contact.jsx |
| Accent color | src/index.css → --accent |

### Add your resume PDF for download:
Place your PDF in the `public/` folder as `Abhinay_Sukhdeve_Resume.pdf`
The navbar Resume button will auto-download it.

---

## Deploy Online (Free)

### Vercel (Recommended)
1. Push to a GitHub repo
2. Go to https://vercel.com → Import project
3. Vercel auto-detects Vite → Click Deploy

### Netlify
1. Run `npm run build`
2. Drag the `dist/` folder to https://netlify.com

---

## Tech Stack
- React 18 + Vite 5
- Tailwind CSS 3
- Framer Motion (animations)
- Lucide React (icons)
- react-type-animation
- react-intersection-observer
