# Mohammed Baqir — Portfolio

Personal portfolio site built with React 19, TypeScript, Vite, Tailwind CSS v4 and Framer Motion.
English and Arabic (RTL) are supported, with light and dark themes.

## Development

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check and production build
npm run lint
```

## Editing content

- **Text** (both languages): `src/locales/en/translation.json` and `src/locales/ar/translation.json`
- **Links, tags, icons, featured projects, skills**: `src/data/content.ts`
- **Theme tokens** (accent colour, surfaces, fonts): `src/index.css`
- **CV**: `src/assets/CV/resume.pdf`

## Deployment

Pushes to `master` are built and published to GitHub Pages by
`.github/workflows/deploy-pages.yml`, at https://mohmmad-ow.github.io/portfolio/.
