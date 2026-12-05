# Raghul Deepan — Portfolio

Personal developer portfolio built with React 19, TypeScript, Vite 6, Tailwind CSS 4, Motion.

## Requirements
- Node.js 18+ (20+ recommended)
- pnpm (`npm install -g pnpm`) — npm or yarn also work

## Run locally
```bash
pnpm install
pnpm dev
```
Open the address printed in the terminal (default http://127.0.0.1:5173).

## Production build
```bash
pnpm build      # outputs to dist/
pnpm preview    # preview the build locally
```
Deploy the `dist/` folder to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages).

## Project structure
```
index.html              SEO metadata, fonts, structured data
public/                 Static assets: resume PDF, photo (img/), favicon, manifest, og-image
src/data.ts             ALL content: skills, projects, experience, education, contact details
src/sections/           Nav, Hero, About, Skills, Projects, Experience, Education, Contact
src/components/ui.tsx   Shared pieces: Reveal, Typewriter, Badge, icons
src/index.css           Theme colors, fonts, glass/gradient styles
```

## Editing content
Update text, projects and links in `src/data.ts`. Replace the resume at `public/Raghul_Deepan_Resume.pdf` and the photo at `public/img/raghul.png`.

The site URL is set to `https://rd1445.github.io/` in the `canonical`, `og:url`, `og:image` and `twitter:image` tags in `index.html`; change them if you move to a custom domain.

## Notes
- The `server/` folder is an unused starter backend that came with the project scaffold. The portfolio does not need it; you can delete it.
- The contact form opens the visitor's email app (mailto), so no backend is required.
