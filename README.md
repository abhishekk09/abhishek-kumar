# Abhishek Kumar: Portfolio

Personal portfolio for Abhishek Kumar, Tech Lead / Engineering Manager (React Native, React, Next.js, Node.js).
Live at **https://abhishekk.vercel.app**.

Built with Next.js 15 (App Router), Tailwind CSS and Motion, deployed on Vercel.

## Updating content

All text on the site lives in one file: `app/_data/resume.ts` (profile, stats, experience, impact stories, skills, education).

When the resume changes:

1. Edit `app/_data/resume.ts`.
2. Replace `public/Abhishek_Resume.pdf` with the new PDF (keep the file name so existing links keep working).
3. Set `openToRoles` in `app/_data/resume.ts` to `false` to hide the "Open to roles" badge.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## What's included

- Single-page portfolio: hero with key stats, about, impact stories, experience timeline, skills, education and contact
- SEO: metadata, Open Graph / Twitter cards, generated social share image (`app/opengraph-image.tsx`), JSON-LD `Person` schema, `sitemap.xml` and `robots.txt`
- Responsive, keyboard accessible, and respects reduced-motion settings
