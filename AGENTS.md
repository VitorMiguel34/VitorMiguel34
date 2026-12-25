# Repository Guidelines

## Project Structure & Module Organization

This is a single-page React portfolio built with Vite. `main.jsx` contains the page components, content, and client-side behavior. `style.css` holds global styles alongside Tailwind utility classes used in JSX. `index.html` is the Vite entry point, and `me.jpeg` is the local portrait asset. `vite.config.js` configures the build; `vercel.json` configures deployment. `.github/workflows/github-stats.yml` maintains the GitHub statistics shown in `README.md`. Vite writes production output to `dist/`, which is ignored by Git. There is currently no `src/` or test directory.

## Build, Test, and Development Commands

- `npm ci`: install the exact dependencies in `package-lock.json`.
- `npm run dev`: start the local Vite development server.
- `npm run build`: create the production bundle in `dist/`.
- `npm run preview`: serve the built bundle locally for a final check.

Run `npm run build` before opening a pull request. The project has no `test` or `lint` script at present.

## Coding Style & Naming Conventions

Use the existing two-space indentation in JSX and CSS, double quotes in JavaScript, and semicolons. Keep React components in PascalCase (for example, `Header`), local variables and functions in camelCase, and CSS class names in lowercase kebab-case. Prefer Tailwind utilities for layout and spacing already expressed in JSX; add shared or complex styling to `style.css`. Keep visible portfolio copy in Portuguese, consistent with the current page. No formatter or linter is configured, so review formatting in the edited files before committing.

## Testing Guidelines

There is no automated test framework or coverage requirement yet. For UI changes, run `npm run build`, then check the page with `npm run dev` or `npm run preview`. Verify desktop and mobile layout, navigation links, keyboard focus, and any animation or content you changed. If you add tests, document their command and naming convention in `package.json` and this guide.

## Commit & Pull Request Guidelines

Recent commits use short, descriptive subjects, usually in Portuguese (for example, `atualiza readme`); a `feat:` prefix also appears for feature work. Keep each commit focused and use a similarly concise subject. Pull requests should explain the change, list the local checks performed, and include before-and-after screenshots for visible UI changes. Link an issue when one exists.

## Configuration & Secrets

Do not commit credentials or local environment files. `.gitignore` excludes `.env*` except `.env.example`; document any new required variable in an example file without real values.
