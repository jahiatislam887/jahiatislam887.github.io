# Jahiat Islam · Portfolio

Personal portfolio of **Jahiat Islam**, a Computer Science and Engineering undergraduate at International Islamic University Chittagong (IIUC), and aspiring software engineer with interests in cybersecurity and machine learning research.

**Live site:** https://jahiatislam887.github.io/

![Portfolio screenshot](docs/screenshot.png)

## Features

- Single-page portfolio: Hero, About (bento grid), Skills, Projects, Research, Education, Achievements, GitHub, Resume, Contact
- Light mode by default, with a high-contrast dark mode; the choice is remembered between visits
- Skills orbit styled as a security scanner (shield core, radar sweep, data packets), linked to the categorised skill list, plus a moving "now" ticker
- Project category filters (All / Full-Stack / Frontend / IoT) and accessible project detail dialogs
- Interactive research methodology diagram (8 steps, auto-play with pause, click any step)
- GitHub section with the profile ID and link (no API calls, nothing to rate-limit)
- Contact form that opens the visitor's own email app (GitHub Pages has no backend), plus copy-email button
- Scroll progress bar, active navigation highlighting, mobile menu, smooth scrolling
- Respects `prefers-reduced-motion`; keyboard accessible; skip link; semantic HTML
- SEO: meta description, canonical URL, Open Graph and Twitter cards, JSON-LD `Person` data, `sitemap.xml`, `robots.txt`, custom `404.html`
- Self-hosted fonts (no third-party font requests) and responsive WebP images

## Tech stack

React · TypeScript · Vite · Tailwind CSS v4 · Motion for React · Lucide icons · Oxlint · GitHub Actions · GitHub Pages

## Folder structure

```
.
├── .github/workflows/deploy.yml   # builds and deploys to GitHub Pages on every push to main
├── docs/                          # README screenshot and setup guide (Bangla)
├── public/                        # copied as-is into the site
│   ├── images/                    # profile photos (WebP), social preview image
│   ├── resume/                    # put the approved CV PDF here
│   ├── 404.html, favicon.svg, robots.txt, sitemap.xml
├── src/
│   ├── data/portfolio.ts          # ALL site content lives here
│   ├── components/                # Navbar, Footer, ProjectCard, ProjectModal, ...
│   ├── sections/                  # Hero, About, Skills, Projects, Research, ...
│   ├── hooks/                     # theme + active-section hooks
│   ├── utils/                     # asset path + clipboard helpers
│   ├── App.tsx, main.tsx, index.css
├── index.html                     # SEO and social metadata
└── vite.config.ts
```

## Run it locally

Requirements: [Node.js LTS](https://nodejs.org/) (22 or newer) and Git.

```bash
npm install        # install dependencies (first time only)
npm run dev        # start the dev server at http://localhost:5173
npm run lint       # check code quality
npm run typecheck  # check TypeScript types
npm run build      # production build into dist/
npm run preview    # preview the production build at http://localhost:4173
```

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which installs dependencies, lints, type-checks, builds and publishes `dist/` to GitHub Pages.

One-time setup on GitHub: **Repository → Settings → Pages → Build and deployment → Source: GitHub Actions**.

To publish an update:

```bash
git add .
git commit -m "Update portfolio content"
git push
```

Then watch the run under the repository's **Actions** tab. The site updates about a minute after it finishes.

### Troubleshooting

| Problem | Fix |
| --- | --- |
| Blank page, or CSS/JS missing | The site uses a relative base (`base: './'` in `vite.config.ts`), which works for `username.github.io`. Make sure Pages is set to **GitHub Actions**, not "Deploy from a branch". |
| Workflow fails at "Deploy" | Check Settings → Pages source is **GitHub Actions**, and the repository is public (free accounts). |
| Broken image or CV link | Files must be inside `public/` and paths in `portfolio.ts` must not start with `/`. |
| 404 on a URL | Expected for unknown paths: the custom `404.html` is shown. |

## Updating content

Almost everything is in **`src/data/portfolio.ts`**.

- **Profile photo:** replace `public/images/profile.webp` and the `profile-480/800/1200.webp` sizes (4:5 portrait). Update `public/images/og-image.jpg` for link previews.
- **CV:** the site shows the CV as a view-only image (`public/resume/cv-page-1.webp`, phone number removed) with no download button. To replace it, export each CV page as an image into `public/resume/` and list them in `resume.pages`. Only if you want a downloadable PDF, add it at `public/resume/Jahiat_Islam_CV.pdf` and set `resume.available` to `true`.
- **Personal info and links:** edit `profile` (email, GitHub, LinkedIn, headline, tagline).
- **Skills:** edit `skillGroups`. Add `note: 'Familiar'` to mark something you are still learning. Add an `icon` key to place it in the orbit.
- **Projects:** add an object to `projects`. Only set `repo` / `demo` when the link is verified; empty links are hidden automatically.
- **Research progress:** edit `research` (status, objectives, workflow, `statusNote`). Add results only once they are final.
- **Education:** edit `education`.
- **Achievements, certifications, workshops, publications:** add items to the matching list in `achievements`. Empty categories stay hidden.
- **Phone number:** hidden by design. To show it, set `profile.phone` and `profile.showPhone`.

After editing, run `npm run build` to check, then commit and push.

---

Designed & Developed by Jahiat Islam.
