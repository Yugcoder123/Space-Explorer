<div align="center">

# 🚀 Space Explorer

### An immersive 3D journey through space, right in your browser.

*Built with React, Vite and an interactive Spline 3D scene.*

<br>

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Spline](https://img.shields.io/badge/Spline-3D%20Scene-FF5A5F?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

![Status](https://img.shields.io/badge/status-in%20development-orange?style=flat-square)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-blueviolet?style=flat-square)

[✨ Features](#-features) • [🚀 Quick Start](#-quick-start) • [🧱 Tech Stack](#-tech-stack) • [📁 Structure](#-project-structure) • [🌐 Deploy](#-deploy-to-github-pages) • [🗺️ Roadmap](#️-roadmap)

</div>

---

## 🌌 About

**Space Explorer** is a front-end web project that puts a fully interactive 3D space scene behind a clean, modern interface. The scene is designed in [Spline](https://spline.design) and rendered live in the browser, while React handles the interface layered on top.

The project is in its early stages and is growing fast. The foundation (the 3D scene, the navigation bar and the build setup) is in place, and more pages and features are on the way.

---

## ✨ Features

| | Feature | Details |
|---|---------|---------|
| 🪐 | **Interactive 3D scene** | A Spline scene fills the whole screen as a live background |
| 🧭 | **Navigation bar** | Logo plus About, Contact, Services and Log In buttons |
| ⚡ | **Lightning-fast dev experience** | Vite with Hot Module Replacement (HMR) |
| 🧩 | **Component-based** | Small, reusable React components (`NavBar`, `SplineScene`) |
| 🧹 | **Linting built in** | ESLint with React Hooks and React Refresh rules |
| 🔀 | **Routing ready** | `react-router-dom` is installed for multi-page navigation |

---

## 🖼️ Preview

<!-- 📸 Add a screenshot or GIF of your app here: -->
<!-- ![Space Explorer Preview](public/preview.png) -->

*Screenshot coming soon.*

---

## 🚀 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer recommended)
- npm (comes with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Yugcoder123/Space-Explorer.git

# 2. Go into the project folder
cd Space-Explorer

# 3. Install dependencies
npm install

# 4. Start the dev server
npm run dev
```

Then open the local URL shown in your terminal (usually `http://localhost:5173`). 🎉

> 💡 The 3D scene loads from Spline's servers, so you'll need an internet connection the first time.

### Available Scripts

| Command | What it does |
|---------|--------------|
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Create an optimized production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check the code with ESLint |

---

## 🧱 Tech Stack

| Technology | Purpose |
|------------|---------|
| ⚛️ **React 19** | UI components |
| ⚡ **Vite 7** | Build tool and dev server |
| 🎨 **Spline** (`@splinetool/react-spline`, `@splinetool/runtime`) | Interactive 3D scene |
| 🔀 **React Router 7** | Page routing |
| 🧹 **ESLint 9** | Code quality |
| 📦 **gh-pages** | Deployment to GitHub Pages |

---

## 📁 Project Structure

```
Space-Explorer/
├── 📂 public/              → static assets
├── 📂 src/
│   ├── 📂 assets/images/   → logo and images
│   ├── 📄 App.jsx          → main app + NavBar component
│   ├── 📄 spline.jsx       → full-screen Spline 3D scene
│   ├── 📄 main.jsx         → app entry point
│   └── 🎨 index.css        → global styles
├── 📄 index.html           → HTML template
├── ⚙️  vite.config.js       → Vite configuration
├── ⚙️  eslint.config.js     → ESLint configuration
└── 📦 package.json         → dependencies & scripts
```

---

## 🧠 How It Works

The 3D scene sits behind everything else. `spline.jsx` renders it as a fixed, full-viewport layer pushed to the back with a negative `z-index`, so the interface floats on top of it:

```jsx
<Spline
  scene="https://prod.spline.design/V8o0cyWGEvREob1M/scene.splinecode"
  style={{ position: "fixed", inset: 0, zIndex: -1 }}
/>
```

`App.jsx` then simply stacks the `NavBar` over the `SplineScene`. Because the 3D layer is separate from the UI, you can swap in a different Spline scene by changing a single URL.

---

## 🌐 Deploy to GitHub Pages

The `gh-pages` package is already installed. To publish your site:

**1. Set the base path** in `vite.config.js`:

```js
export default defineConfig({
  plugins: [react()],
  base: '/Space-Explorer/',
})
```

**2. Add these scripts** to `package.json`:

```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

**3. Deploy:**

```bash
npm run deploy
```

Your site will go live at `https://yugcoder123.github.io/Space-Explorer/` 🌍

---

## 🗺️ Roadmap

- [ ] 🔗 Make the navbar buttons functional (About, Contact, Services, Log In)
- [ ] 📄 Add pages with React Router
- [ ] 🪐 Planet and space-object info sections
- [ ] 🎨 Glassmorphism navbar styling over the 3D scene
- [ ] 📱 Responsive layout for mobile and tablet
- [ ] ⏳ Loading screen while the 3D scene loads
- [ ] 🔐 Log In flow
- [ ] 🌐 Live demo on GitHub Pages

---

## 🤝 Contributing

Ideas, bug reports and pull requests are all welcome!

```bash
# 1. Fork the repo, then create a branch
git checkout -b feature/amazing-idea

# 2. Make your changes and commit
git commit -m "Add amazing idea"

# 3. Push and open a Pull Request
git push origin feature/amazing-idea
```

Found a bug or have a suggestion? [Open an issue](https://github.com/Yugcoder123/Space-Explorer/issues).

---

<div align="center">

### 👤 Author

**Yugcoder123** · [GitHub](https://github.com/Yugcoder123)

If you like this project, drop a ⭐ and help it reach more explorers.

*Ad astra per aspera. 🌠*

</div>
