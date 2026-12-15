# WorshipStage

## 1. Project overview
WorshipStage is a free-first platform of practical tools for worship musicians, keyboardists and church music teams. This repository is the **public website foundation only**: a static site that introduces the platform and links to the products. The music apps are separate projects:

- Lyrics: [MIDI-Lyrics](https://github.com/eldanpaderan/MIDI-Lyrics) (independent repo)
- Metronome: [LiveStageMetronome](https://github.com/eldanpaderan/LiveStageMetronome) (independent repo)
- Studio, Sounds, Setlist: coming soon (listed as such, nothing functional yet)

No database, auth, payments, backend, analytics or stored user data.

## 2. Technology stack
React 18, TypeScript, Vite, plain modern CSS, React Router (the only extra dependency), GitHub, GitHub Actions, Cloudflare Pages.

## 3. Folder structure
```
.github/workflows/build.yml   CI build validation
public/                       favicon.svg, _redirects (SPA fallback)
src/config/                   site.ts, links.ts (all external URLs), products.ts
src/types/                    Product type
src/components/               Layout, Header, Footer, ProductCard, ProductList, Logo
src/pages/                    Home, Products, About, NotFound
src/hooks/                    usePageTitle
src/styles/                   tokens.css, base.css, components.css
```

## 4. Local development
Requires Node 22 LTS (see `.nvmrc`; Node >= 20.19 works).
```
npm install
npm run dev
```

## 5. Build
```
npm run build     # type-check + production build into dist/
npm run preview   # serve dist/ locally
```

## 6. GitHub workflow
`.github/workflows/build.yml` runs on pushes to `main` and on pull requests: `npm ci`, then `npm run build`. The check fails if the build fails. It needs no secrets. Keep `package-lock.json` committed. Dependency tips: run `npm audit` and `npm outdated` occasionally, and add packages only when truly needed.

## 7. Cloudflare Pages deployment
1. Push this repo to GitHub.
2. Cloudflare dashboard: Workers & Pages, Create, Pages, Connect to Git, pick the repo.
3. Settings: Framework preset **Vite** (or None), Build command `npm run build`, Build output directory `dist`.
4. Environment variables: `NODE_VERSION` = `22` (required). `VITE_SITE_URL` = your public site URL, e.g. `https://worshipstage.example` (optional; enables the social preview image tags, set it once the domain is known).
5. Save and deploy. Every push to `main` deploys; other branches get preview URLs.

`public/_redirects` makes page routes like `/products` work on refresh.

## 8. Custom domain
Pages project, Custom domains, Set up a domain, enter your domain. If the domain's DNS is on Cloudflare, records are added automatically; otherwise add the CNAME shown to your DNS provider. HTTPS is issued automatically.

## 9. Updating product links
Edit only `src/config/links.ts`. The current values are **placeholders** pointing at the GitHub repos; replace them with the deployed app URLs. To change a product's status or text, edit `src/config/products.ts`. To show a screenshot on a card, put an optimized image (WebP/PNG, ~800px wide) in `public/screenshots/` and add an `image` entry (src, alt, width, height) to that product.

## 10. Future infrastructure roadmap
Add only when a real need appears: custom domain and a real contact method, Privacy Policy and Terms pages (real legal text), privacy-friendly analytics (optional), then accounts/storage/payments only if cloud features or premium Sounds require them.
