# Santhosh Kumar — Engineering Portfolio

A responsive Angular 20 portfolio based on the supplied résumé. The story follows a practical engineering arc: **legacy systems → enterprise applications → modernization → future architecture**.

## What’s included

- Angular 20, strict TypeScript, and Tailwind CSS 4.
- Responsive layouts, dark/light themes, animated engineering visuals, reduced-motion support, scroll reveals, and a back-to-top control.
- Résumé-backed experience, skills, two projects, education, award, and certification.
- Interactive portfolio console: `help`, `skills`, `projects`, `experience`, and `contact`.
- A downloadable copy of the supplied résumé at `public/Santhosh_Kumar_Resume.pdf`.
- Search metadata, `robots.txt`, `sitemap.xml`, and a GitHub Pages Actions workflow.

The résumé mentions LinkedIn but does not contain its URL or a GitHub profile. No social links or GitHub activity are fabricated. The project is described without adding unreported technologies, certifications, awards, or impact figures.

## Run locally

Requirements: Node.js 20.19+, 22.12+, or 24+ and npm.

```bash
npm ci
npm start
```

Open the local URL printed by Angular CLI.

## Build and test

```bash
npm run build
npm test -- --watch=false
```

The static site is emitted to `dist/santhosh-portfolio/browser`.

## Publish with GitHub Pages

1. Create a GitHub repository named `santhosh-portfolio` and push this project to its `main` branch.
2. Before publishing, replace `github-username` in `src/index.html` (canonical and Open Graph URLs) and `public/robots.txt` / `public/sitemap.xml` with the actual GitHub username. If the repository name changes, update the path in those files as well.
3. In the GitHub repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
4. The workflow at `.github/workflows/deploy.yml` installs dependencies, builds with the repository path as its base href, and deploys to Pages on every push to `main`.
5. After the first successful workflow run, open **Settings → Pages** to find the published site URL.

The workflow uses the GitHub-hosted Ubuntu runner. If the repository is private, confirm your GitHub plan supports Pages for private repositories before enabling deployment.

## Project structure

```text
santhosh-portfolio/
├── .github/workflows/deploy.yml
├── .postcssrc.json
├── public/
│   ├── .nojekyll
│   ├── Santhosh_Kumar_Resume.pdf
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── app/
│   │   ├── app.html
│   │   ├── app.spec.ts
│   │   ├── app.ts
│   │   └── portfolio-data.ts
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── angular.json
├── package.json
├── package-lock.json
└── README.md
```
