# Hridyansh Shukla — Portfolio (Next.js 15)

Real content, real projects. Includes your uploaded posters, videos and resume in `public/`.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Structure

```
app/
  layout.tsx        Root layout, fonts, nav, footer
  page.tsx           Home (hero, web work, design, motion, about)
  projects/page.tsx  Full project gallery
  contact/page.tsx   Contact page
components/          Hero, WebProjects, GraphicDesign, VideoShowcase, About, Navbar, Footer
lib/data.ts          All real content — edit this file to add/remove projects
public/images/       Your poster designs (The Perch, Deific Digital, campaign)
public/videos/       Your cinematic + hero videos
public/resume.pdf     Your resume, linked from the Contact page
```

## Adding more work

Open `lib/data.ts` — add an entry to `webProjects`, `posters`, or `videos`, drop the matching
file into `public/images/` or `public/videos/`, and it shows up automatically.

## Deploy

Push to GitHub, then import the repo on [vercel.com](https://vercel.com) — it's a stock Next.js
app, no extra config needed. Free tier is enough for a portfolio.

## Notes

- One large source file (`98.mp4`, ~144MB) was left out to keep the project light for a repo/zip.
  Drop it into `public/videos/` yourself and add a tile in `VideoShowcase` if you want it live.
- Skill icon strings in the hero orbit (`Hero.tsx`) are text chips — swap them for real brand SVGs
  from `lucide-react`/`simple-icons` if you want actual logos spinning instead of labels.
