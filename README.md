# Maissene Jradi — Portfolio

Personal portfolio (EN / FR) of Maissene Jradi, Data Science engineering student
focused on generative AI, machine learning and computer vision.

- LinkedIn: [linkedin.com/in/maissene-jradi-863b83368](https://www.linkedin.com/in/maissene-jradi-863b83368)
- GitHub: [github.com/MaisseneJradi](https://github.com/MaisseneJradi)

## Stack

Next.js 16 (static export), React 19, Tailwind CSS 4, Framer Motion, shadcn/ui (Base UI), cmdk.

## Editing content

All text lives in [`src/data/profile.ts`](src/data/profile.ts): identity, contact links,
experience, projects, skills, education and every UI string, in English and French.
Fields left `undefined` are hidden in the UI. Remaining `TODO:` comments in that file list
what is still missing (CV PDF, photo, production URL, project demos).

To enable the "Download CV" buttons, copy the PDF to `public/cv.pdf` and set
`identity.cvPath` to `"/cv.pdf"`.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # static site in out/
```

## Deployment

`next build` emits a fully static site in `out/` (`output: "export"`), ready for Vercel
or any static host. Set `siteUrl` in `src/data/profile.ts` to the production URL so the
sitemap, robots.txt and Open Graph tags point to it.
