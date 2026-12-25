# Mohsen Bernaoui, portfolio

A one-page portfolio built with React, TypeScript, Vite and Tailwind CSS. React renders the page to
HTML at build time, so visitors get the content without waiting for JavaScript.

```sh
npm install
npm run dev      # local server
npm run build    # output in dist/
npm run preview  # serve the build
npx tsc -b       # type check (the build does not do it)
```

## Where things live

| To change | Edit |
|---|---|
| Name, introduction, links, resumes, education | `src/content/profile.ts` |
| Projects and their diagrams | `src/content/projects.ts` |
| Jobs and internships | `src/content/experience.ts` |
| Skills | `src/content/skills.ts` |
| Colours and type | `src/index.css` (see `DESIGN.md`) |
| Layout of a section | `src/sections/` |
| Page title, description, structured data | `index.html` |

Photo and resume PDFs are in `public/`. `vite/static-page.ts` does the build-time rendering.
