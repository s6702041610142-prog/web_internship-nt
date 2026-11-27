# Teerapol Portfolio — React + Vite

## 🚀 Quick Start

```bash
# 1. เข้าโฟลเดอร์
cd web_resume

# 2. ติดตั้ง dependencies
npm install

# 3. รัน dev server
npm run dev
```

จากนั้นเปิด http://localhost:5173 ใน browser

## 📦 Build for Production

```bash
npm run build
npm run preview
```

## 🗂 โครงสร้างไฟล์

```
src/
├── main.jsx          # entry point
├── index.css         # CSS variables & global styles
├── App.jsx           # root component
├── App.module.css
├── Navbar.jsx        # fixed top navbar
├── Navbar.module.css
├── Hero.jsx          # hero section
├── Hero.module.css
├── About.jsx         # certificate / internship record
├── Timeline.jsx      # 01 / Experience (NT + IT/Network roles, quote, lab photos)
├── Timeline.module.css
├── Research.jsx      # 02 / Selected projects & request-flow diagram
├── Research.module.css
├── Skills.jsx        # 03 / Grouped skills (AI & RAG, Networking & Security, DevOps)
├── Skills.module.css
├── Education.jsx     # 04 / KMUTNB education & honours
├── Education.module.css
├── About.jsx         # 05 / Contact & resume download
├── About.module.css
├── AppContext.jsx    # language (EN/TH) and theme (dark/light) state
├── useReveal.js      # scroll-reveal hook
├── InteractiveHoverButton.jsx
└── InteractiveHoverButton.module.css
```

Content (text, dates, links) lives inline in each component. Thai and English strings sit side by side in `{ en, th }` objects.

## Tech Stack
- React 18 + Vite 5
- CSS Modules (no extra CSS framework)
- Fonts via Google Fonts: Inter, IBM Plex Sans Thai, JetBrains Mono
