# Maissene Jradi | Portfolio
 
Personal portfolio of **Maissene Jradi**, a Data Science Engineering student focused on generative AI, machine learning and computer vision.
 
🌐 **Live:** [maissene-jradi.vercel.app](https://maissene-jradi.vercel.app)
 
![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=flat&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=flat&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=flat&logo=framer&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat&logo=vercel&logoColor=white)
 
---
 
## ✨ Features
 
- **Bilingual:** English / French, switchable at any time
- **Light & dark themes**
- **Interactive hero:** animated neural-network particle field that reacts to the cursor
- **Command palette** (`Ctrl/⌘ + K`) to search and jump to any section or project
- **Project cards with detail dialogs:** stack, role and repository links
- **Sections:** About · Experience · Projects · Skills · Education · Contact
- **Accessible:** skip link, keyboard navigation, `prefers-reduced-motion` support
- **SEO-ready:** sitemap, robots.txt, dynamic Open Graph image
- **Fast:** fully static export, no server needed
 
---
 
## ✏️ Editing content
 
All content lives in a single file, [`src/data/profile.ts`](src/data/profile.ts): identity, links, experience, projects, skills, education and every UI string, in English and French. Fields left `undefined` are hidden in the UI.
 
To enable the **Download CV** button, copy the PDF to `public/cv.pdf` and set `identity.cvPath` to `"/cv.pdf"`.
 
---
 
## 🛠️ Development
 
```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # static site in out/
```
 
## 🚀 Deployment
 
`next build` produces a fully static site in `out/` (`output: "export"`), deployed on **Vercel**. `siteUrl` in `src/data/profile.ts` sets the URL used by the sitemap, robots.txt and Open Graph tags.
 
---
 
## 📫 Contact
 
[LinkedIn](https://www.linkedin.com/in/maissene-jradi-863b83368) · [GitHub](https://github.com/MaisseneJradi)
 
