# Studio Nova — Agency Website

A bilingual (English/French) marketing site for an AI & automation studio. Light theme, hero carousel, ready for one-click Netlify deployment.

## Stack

- **Vite** + **React 18**
- **react-router-dom** for routing
- **Tailwind CSS** for styling
- **lucide-react** for icons

## Getting started

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # builds to /dist
npm run preview      # preview the production build locally
```

## What is on the site

**Home page** (`/`)
- Big hero statement
- Auto-advancing **carousel** featuring 5 projects with video/image and case-study overlay
- Stats strip
- Three core services
- Full project grid (6 projects)
- Four-step process
- Contact CTA

**About page** (`/about`)
- Story
- Four guiding values
- Three founding partners
- Partnership / ownership block

## Adding your real project media

The site uses animated SVG fallbacks until you add real media. To swap them in:

1. Drop the file in `public/projects/`:
   - `public/projects/support-agent.mp4`
   - `public/projects/support-agent.jpg` (poster shown before video loads)
2. Edit `src/data/content.js` for that project:
   ```js
   media: {
     video: '/projects/support-agent.mp4',
     poster: '/projects/support-agent.jpg',
   },
   ```
3. The carousel will use the real media automatically.

**Encoding tip** (run with ffmpeg):
```bash
ffmpeg -i input.mov -c:v libx264 -crf 28 -preset slow \
       -vf "scale=1920:-2" -an -movflags +faststart \
       public/projects/support-agent.mp4
```
Strip audio (`-an`) since videos autoplay muted. Aim for under 2MB per clip.

## Editing copy

All UI text lives in `src/i18n/translations.js` — `en` and `fr` blocks. Add a third language by adding another block with the same shape and updating `LangContext.jsx`.

## Editing projects and team

`src/data/content.js`. Each project has bilingual title, summary, metric — plus a `bg` color used by the animated fallback so each card looks distinct.

## Deploying to Netlify

### Option A — Git deploy (recommended)
1. Push this repo to GitHub.
2. On netlify.com → **Add new site** → **Import from Git** → pick the repo.
3. Netlify auto-detects everything from `netlify.toml`. Click Deploy.

### Option B — Netlify CLI
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Option C — Drag and drop
1. `npm run build`
2. Drag the `dist/` folder onto the Netlify dashboard.

## Custom domain

Netlify dashboard → **Domain settings** → **Add custom domain**. SSL is automatic (Let's Encrypt).

## Optional next steps

- Replace placeholder team avatars: drop photos in `public/team/` and set `avatar` in `content.js`
- Hook the contact CTA to a real form (Netlify Forms is built-in — add `data-netlify="true"` to a `<form>`)
- Add Plausible or Umami for privacy-friendly analytics
- Add individual `/projects/[slug]` case study pages
