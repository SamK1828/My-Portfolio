# Samarth Deelip Kalegaonkar | Java Backend Developer

A responsive Java-backend-focused portfolio built with React and Vite. It presents experience, selected Java projects, skills, education, certifications, contact links, and a downloadable résumé. The interface supports dark and light themes, reduced-motion preferences, keyboard navigation, and touch layouts.

Use Node.js 20.19+ or 22.12+ (`.nvmrc` selects 22.12.0).

## Run locally

```shell
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Build and validate

```shell
npm run lint
npm test
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Page structure

Home, About, Experience, Selected Projects, Skills, Education, Certifications, and Contact.

Project cards distinguish documented personal contributions from team-level project features. For setup instructions and technical details, use each linked source repository's README. The hospital project requires its own source repository and MySQL configuration to run locally; it is not included in this portfolio repository.

## Project layout

- `src/App.jsx` — root layout, theme toggling, scroll progress, and section composition
- `src/data/portfolio.js` — structured content for experience, projects, skills, education, and certifications
- `src/components/` — modular section components, navigation bar, and copy controls
- `src/App.test.jsx` — Vitest + Testing Library smoke tests
- `src/index.css` — portfolio styles, responsive layouts, themes, and motion preferences
- `public/images/` — optimized profile, theme logos, and social preview image
- `public/files/` — downloadable résumé
- `reference-assets/images/` — original design assets retained outside the deployed public directory

## Contact

- Email: [kalegaonkarsamarth@gmail.com](mailto:kalegaonkarsamarth@gmail.com)
- LinkedIn: [linkedin.com/in/samarth-deelip-kalegaonkar](https://www.linkedin.com/in/samarth-deelip-kalegaonkar/)
- GitHub: [github.com/SamK1828](https://github.com/SamK1828)
