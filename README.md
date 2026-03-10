# Sakshi Vishwakarma — Portfolio

A bold, dark-themed single-page portfolio built with **React + Vite**.

---

## 📁 Project Structure

```
src/
├── assets/
│   ├── projects/          ← Drop project screenshots here (.png/.jpg/.webp)
│   │   └── README.md      ← Instructions for adding project images
│   └── certificates/      ← Drop certificate images here (.jpg/.png/.webp)
│       └── README.md      ← Instructions for adding certificate images
│
├── components/
│   ├── Navbar.jsx         ← Desktop pill nav + mobile fullscreen hamburger menu
│   ├── Navbar.css
│   ├── Cursor.jsx         ← Custom magnetic cursor (hidden on mobile)
│   └── Cursor.css
│
├── pages/
│   ├── Home.jsx           ← Full single-page: Hero → About → Projects → Skills → Certs → CTA
│   ├── Home.css
│   ├── Contact.jsx        ← Separate contact page with glass form + socials
│   └── Contact.css
│
├── styles/
│   └── globals.css        ← CSS variables, reset, shared utilities
│
├── App.jsx                ← React Router setup (/ and /contact routes)
└── main.jsx               ← Entry point
```

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
http://localhost:5173
```

---

## 🖼 Adding Your Images

### Project Screenshots
1. Save your screenshot to `src/assets/projects/` (e.g., `student-management.png`)
2. In `src/pages/Home.jsx`, uncomment:
   ```js
   import studentMgmtImg from '../assets/projects/student-management.png'
   ```
3. In the `PROJECTS` array, set `img: studentMgmtImg`

### Certificate Images
1. Save your cert image to `src/assets/certificates/` (e.g., `python-cert.jpg`)
2. In `src/pages/Home.jsx`, uncomment:
   ```js
   import pythonCertImg from '../assets/certificates/python-cert.jpg'
   ```
3. In the `CERTIFICATIONS` array, set `img: pythonCertImg`

### Contact Background Image
1. Save a background image to `src/assets/` (e.g., `contact-bg.jpg`)
2. In `src/pages/Contact.jsx`, uncomment:
   ```js
   import contactBg from '../assets/contact-bg.jpg'
   ```
3. Replace the `<div className="contact-bg__gradient" />` with:
   ```jsx
   <img src={contactBg} alt="" className="contact-bg__img" />
   ```

---

## ✏️ Updating Your Data

All personal data is stored as arrays at the top of `src/pages/Home.jsx`:

| Array             | What it controls                  |
| ----------------- | --------------------------------- |
| `EDUCATION`       | Timeline entries (About section)  |
| `PROJECTS`        | Project cards                     |
| `SKILL_GROUPS`    | Skills grid (4 columns)           |
| `CERTIFICATIONS`  | Cert cards with image support     |
| `ACHIEVEMENTS`    | Row list below certifications     |
| `INTERESTS`       | Tag chips in About section        |

---

## 🎨 Design Tokens

All colors and fonts live in `src/styles/globals.css` under `:root`:

```css
--bg:      #080808      /* Page background */
--accent:  #c8ff00      /* Lime green accent */
--text:    #f0eeea      /* Primary text */

--font-display: 'Syne', sans-serif
--font-serif:   'Instrument Serif', serif
--font-mono:    'JetBrains Mono', monospace
```

---

## 📱 Responsive Breakpoints

| Breakpoint | Behavior                             |
| ---------- | ------------------------------------ |
| > 900px    | Desktop pill navbar                  |
| ≤ 900px    | Mobile hamburger → fullscreen menu   |
| ≤ 768px    | Stacked layouts, hidden hero stats   |
| ≤ 480px    | Compact padding, single-col skills   |

---

## 🏗 Build for Production

```bash
npm run build
# Output in /dist — deploy to Vercel, Netlify, GitHub Pages, etc.
```
