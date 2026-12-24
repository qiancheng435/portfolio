# Cheng Qian • Portfolio

[View the live portfolio](https://qiancheng435.github.io/portfolio/)

Next.js App Router, TypeScript, React, Tailwind CSS, Lucide and Motion. The site builds static pages from local data. There are no accounts, database connections, API keys, analytics scripts or external font requests. GitHub, Tableau, Kaggle and LinkedIn open external sites.

## Run locally

Use Node.js 22 and npm. From the directory containing this README run

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For a production preview run `npm run build` followed by `npm start`. Stop any previous production preview before rebuilding it.

## Before publishing

- Update availability and graduation dates in `src/data/profile.ts` as they change.
- The page shows a public contact email and city. Review the contact information in the downloadable résumé before each update. To change the download, replace `public/resume/Cheng-Qian.pdf` or set `profile.resume` to another local PDF path. Omit the field to hide downloads.
- The four documented projects appear by default. Set `NEXT_PUBLIC_SHOW_SAMPLES=true` in .env.local and restart or rebuild to preview six additional labeled fixtures from `src/data/samples.ts`. Leave this unset for production and automated tests.
- Clipboard access requires localhost or HTTPS. Set the optional `tableau`, `kaggle`, `linkedin` and `github` profile URLs to update all social links.
- Use only content you have permission to share. Files under public and all client data are public. Do not include raw customer records, confidential metrics, personal addresses or tokens.

## Edit content

| File | Contents |
| --- | --- |
| src/types/portfolio.ts | Typed profiles, projects, education, certifications, experience and skills |
| src/data/profile.ts | Personal details, public links, experience, skills, education and certification arrays |
| src/data/moments.ts | Photos, event labels, bilingual captions, accessible descriptions and framing |
| src/data/courses.ts | English and Chinese course titles, codes and catalog links |
| src/data/projects.ts | Project cards, case studies, verified metrics and images |
| src/i18n/messages.ts | English and simplified Chinese labels |
| src/app/globals.css | Measured colors, layout, spacing, typography and responsive rules |
| src/app/icon.svg | Initials in the browser tab. Update alongside profile.initials when changing identity. |

Use `t("English", "中文")` for localized values in the data files. Blank education and certification arrays hide those sections. Use a unique lowercase URL slug, a YYYY-MM date, and a matching icon key for each project. Omit sections without supporting material. Place dashboard images in `public/projects` and supply localized alt text. Set `openSource` only when the license permits it. Use full HTTP(S) URLs for repository and live demo links. Matching skill names link to the first documented project that lists the technology.

The language preference stays in localStorage. Metadata and static routes are regenerated on build.

The [retail analysis](https://github.com/qiancheng435/retail-sales-customer-analytics) supplies the two Tableau screenshots, documented results and methodology. Keep the accompanying [license](docs/retail-license.txt) with these assets. Historical revenue shares are descriptive and do not establish causal lift.

## About Me photos

Place photos in `public/moments` and edit `src/data/moments.ts` to set the order and bilingual text. Each entry pairs an event label with an action phrase. Use `position` to adjust the visible crop. The GitHub Pages build serves the files directly. The source photos will also be publicly accessible if you deploy.

The About section sits just above Let’s Connect. Its photo stack advances every two seconds while visible. Hover over the album or move keyboard focus into it to pause. With reduced motion enabled, photos advance manually. Click the front photo or focus it and press Enter or Space to advance. Select a thumbnail to jump directly to a photo. The stack loops after the last photo and respects reduced motion.

## Appearance and interaction

The navigation switch uses the reference site's dark default and saves the selected theme in localStorage. The same theme applies to every case study. Projects and Skills scroll continuously at one card width every ten seconds. Both rows pause on hover or keyboard focus. Use the next arrow, touch, mouse drag or the left and right keys to browse the cards. With reduced motion enabled, the rows wait for input and the next button advances instantly. Email and copy actions are in the contact section.

Update work history, degrees and logo paths in `src/data/profile.ts`. The university wordmarks are from [DePaul University](https://en.wikipedia.org/wiki/File:Depaul_U_Logo.svg) and [Portland State University](https://en.wikipedia.org/wiki/File:Portland_State_University_Logo.svg).

Check the [DePaul catalog](https://catalog.depaul.edu/programs/business-analytics-ms/) and [Portland State bulletin](https://pdx.smartcatalogiq.com/en/2025-2026/bulletin/college-of-liberal-arts-and-sciences/mathematics-and-statistics/undergraduate-programs/data-science-bs/) when updating coursework. Each DePaul course number builds a direct course lookup. List DePaul courses by number. Keep PSU courses in subject order (STAT, CS, MTH, PHL) and sort each subject by course number in `src/data/courses.ts`. Edit `previewCodes` on the PSU entry in `src/data/profile.ts` to select the six initial courses. The preview follows the same order as the expanded list. Omit this field to show all courses. Use the PSU course code for transferred courses. The [PCC UNIX course](https://www.pcc.edu/ccog/archive/cs/140u/201403/) is recorded as CS LD. Older PSU bulletin years preserve CS 201 and the original calculus numbers. Keep the transcript, grades and student identifiers out of the website.

## Validate

```sh
npm run check
npm run lint
npm run build
npx playwright install chromium
npm test
```

With Chrome already installed, use `PW_CHANNEL=chrome npm test` in place of the last two commands. Tests start the production server on 127.0.0.1 port 3178. The fixture assertions reflect the supplied projects, email address and download filename. Update those expectations when personalizing the site.

## Publish on GitHub Pages

Push to `main` to run [Publish portfolio](https://github.com/qiancheng435/portfolio/actions/workflows/pages.yml). GitHub Actions installs the locked dependencies, runs `npm run build:pages` and deploys the contents of `out/` to [the existing site](https://qiancheng435.github.io/portfolio/). In Settings → Pages, the deployment source is GitHub Actions.

The Pages build uses the `/portfolio` base path and emits a directory for each project. Use Next.js Link for internal routes and the helper in `src/data/asset.ts` for paths to local public assets. The regular development and Vercel builds use the root path.

## Deploy on Vercel

1. Keep this folder as a standalone Next.js project or select `portfolio` as the root directory in a parent repository. Exclude unrelated analysis files.
2. Import the repository in Vercel, choose the Next.js preset, and use the default install, build and output settings.
3. Set `SITE_URL` to the public origin including https before building. Without it the site uses VERCEL_PROJECT_PRODUCTION_URL or falls back to http://localhost:3000 for local builds.
4. When ready to publish, deploy and check the canonical URLs, sitemap.xml, robots.txt, PDF, contact links and dashboard previews on the chosen domain.

## Visual review

See [light desktop](docs/screenshots/light.png), [light mobile](docs/screenshots/light-mobile.png), [light Chinese desktop](docs/screenshots/zh-light.png), [dark desktop](docs/screenshots/desktop.png), [mobile](docs/screenshots/mobile.png), [Chinese desktop](docs/screenshots/zh-desktop.png), [Chinese mobile](docs/screenshots/chinese.png), [case study](docs/screenshots/retail.png) and [verification notes](docs/verification.md).
