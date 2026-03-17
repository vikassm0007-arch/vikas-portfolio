# 🚀 Vikas S Mirji — Developer Portfolio

> A futuristic, highly interactive developer portfolio built with **React + Vite + Tailwind CSS + Framer Motion**.

[![Tech Stack](https://img.shields.io/badge/React-18-61dafb?logo=react)](https://react.dev)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-11-ff0055?logo=framer)](https://www.framer.com/motion/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3-38bdf8?logo=tailwindcss)](https://tailwindcss.com)

---

## ✨ Features

| Feature | Description |
|---|---|
| 🌌 Particle Background | Mouse-reactive particle field with neon glow |
| ⌨️ Typing Animation | Cycling skill words with delete/retype effect |
| 🖱️ Custom Cursor | Neon dot + lagging ring cursor |
| 📊 Scroll Progress | Gradient progress bar at top of page |
| 🎬 Loading Screen | Animated intro with gradient progress counter |
| 🪟 Glassmorphism Cards | Frosted glass cards with neon borders |
| 📱 Fully Responsive | Mobile & Desktop layouts |
| 🔗 GitHub Stats | Live GitHub stats, top languages, streak |
| 📬 Contact Form | Animated form with success state |
| 🧭 Smooth Navigation | Scroll-spy navbar with mobile menu |

---

## 📁 Folder Structure

```
vikas-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── CursorGlow.jsx        # Custom neon cursor
│   │   ├── LoadingScreen.jsx     # Animated loading intro
│   │   ├── Navbar.jsx            # Sticky scroll-spy nav
│   │   ├── ParticleBackground.jsx # Canvas particle field
│   │   ├── ScrollProgress.jsx    # Top progress bar
│   │   └── TypingEffect.jsx      # Cycling text animation
│   ├── sections/
│   │   ├── About.jsx             # Terminal card + skill cards
│   │   ├── Contact.jsx           # Social links + contact form
│   │   ├── Footer.jsx            # Footer with back-to-top
│   │   ├── GitHubStats.jsx       # Embedded GitHub stats
│   │   ├── Goals.jsx             # Animated timeline with progress
│   │   ├── Hero.jsx              # Full-viewport hero
│   │   ├── Projects.jsx          # Animated project cards
│   │   └── TechStack.jsx         # Tech cards with skill bars
│   ├── App.jsx                   # Root component
│   ├── index.css                 # Global styles + Tailwind
│   └── main.jsx                  # React entry point
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## 🔧 Prerequisites

- **Node.js** v18+ — [Download here](https://nodejs.org/)
- **npm** v9+ (comes with Node.js)

> ⚠️ **Note**: Node.js was not detected on this machine during build time. Please install it from [nodejs.org](https://nodejs.org) before proceeding.

---

## 🏃 Running Locally

```bash
# 1. Navigate to the project folder
cd path\to\vikas-portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open in your browser
# http://localhost:5173
```

---

## 🏗️ Building for Production

```bash
npm run build
```

Output will be in the `dist/` folder. You can preview it with:

```bash
npm run preview
```

---

## 🚀 Deploying to Vercel

### Option 1: Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy from the project folder
vercel

# Follow the prompts:
# - Project name: vikas-portfolio
# - Framework: Vite
# - Build command: npm run build
# - Output directory: dist
```

### Option 2: Vercel Dashboard (Recommended)

1. Push this folder to a **GitHub repository**
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repo
4. Vercel auto-detects Vite — click **Deploy**
5. Your site is live in ~60 seconds! 🎉

**Custom Domain**: After deployment, go to Project Settings → Domains to add your domain.

---

## 🎨 Customization Guide

### Changing Content
All personal data is directly in the section files:

| What to change | Where |
|---|---|
| Name, title, buttons | `src/sections/Hero.jsx` |
| Bio text, skills | `src/sections/About.jsx` |
| Tech stack, skill % | `src/sections/TechStack.jsx` |
| Projects | `src/sections/Projects.jsx` |
| Goals, progress % | `src/sections/Goals.jsx` |
| Contact links | `src/sections/Contact.jsx` |
| GitHub username | `src/sections/GitHubStats.jsx` |

### Adding Resume Download
Replace the onClick handler in `Hero.jsx`:
```jsx
href="/resume.pdf"  // Add your resume to /public/resume.pdf
download
```

### Changing Colors
Edit CSS variables in `src/index.css`:
```css
:root {
  --neon-cyan: #00f5ff;
  --neon-purple: #bf5af2;
  --neon-green: #39ff14;
}
```

---

## 💡 Future Improvements

| Idea | Difficulty |
|---|---|
| 🌍 3D interactive Three.js globe | ⭐⭐⭐ |
| 🤖 AI chatbot assistant | ⭐⭐⭐⭐ |
| 🖥️ Terminal/command palette navigation | ⭐⭐⭐ |
| 📈 Live coding stats (WakaTime API) | ⭐⭐ |
| 🌐 i18n multi-language support | ⭐⭐ |
| ✉️ Real email via EmailJS/Resend | ⭐ |
| 🌙 Light/dark mode toggle | ⭐ |
| 📝 Blog section with MDX | ⭐⭐⭐ |
| 🎮 Easter egg mini-game | ⭐⭐ |

---

## 📝 License

MIT © 2026 Vikas S Mirji
