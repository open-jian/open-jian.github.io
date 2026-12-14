# Jian’s homepage

An English research homepage built with [Feiye](https://github.com/MaxwelsDonc/feiye) and Astro. The page uses pure white, self-hosted Linux Biolinum, blue links, and original publication figures. Typography and publication layout follow the owner’s reference, [Hsueh-Ti Derek Liu’s homepage](https://www.dgp.toronto.edu/~hsuehtil/); see [design and font provenance](docs/DESIGN-SOURCES.md).

## Edit the page

| Content | File |
| --- | --- |
| Name, portrait, links, section visibility | `src/config.ts` |
| Biography | `src/data/intro.md` |
| Research interests (hidden) | `src/data/research.json` |
| Project links (hidden) | `src/data/projects.json` |
| Publications | `src/data/publications.json` |
| Paper figures and sources | `public/images/publications/`, `docs/PUBLICATION-IMAGES.md` |
| Education and experience | `src/data/education.json`, `src/data/experience.json` |
| Combined journey timeline | `src/components/Timeline.astro` |
| Organization logos and sources | `public/images/organizations/`, `docs/LOGO-SOURCES.md` |
| Appearance | `src/styles/global.css` |

Confirmed by the owner: **JIAN XU**, Ph.D. student in **Computer Science and Engineering (CSE) at the University of Texas at Arlington**, enrolled **Jan 2025 – Present**, with research interests in **spatial intelligence and model efficiency**. Current work focuses on **geometric challenges and inference efficiency in world models**, particularly those for robotics. Public email: **jianxu.ac@gmail.com**. Earlier education: master's degree in **Communication and Information Systems**, **University of Electronic Science and Technology of China**, **Sep 2017 – Jun 2020**; bachelor's degree in **Communication Engineering**, **Nanchang University**, **Sep 2013 – Jun 2017**. The owner confirmed the degree levels; specific degree designations such as M.Sc. or B.Eng. have not been assumed. The verified Scholar identity is `uDWttbcAAAAJ`; Scholar and the owner-supplied [LinkedIn profile](https://www.linkedin.com/in/jian-xu-a1899a285/) are linked beside the email. Personal GitHub remains hidden. Five publication records are cross-checked against primary arXiv and lab/coauthor pages; source notes and access limits are recorded in `docs/PUBLICATION-SOURCES.md`. No citation counts are imported. Confirmed work experience: **JavaScript Software Engineer at RingCentral**, **Jul 2021 – Jan 2024**; **Java Backend Developer at Alibaba Group**, **Jun 2020 – Jul 2021**. No seniority or achievements have been inferred. The owner supplied a portrait photo; CV is pending. Other empty CV sections are hidden, and their data files contain no sample achievements.

The hero uses `public/images/jian-seaside-circle.jpg`, a direct 1000×1000 head-and-shoulders crop from the owner-supplied WechatIMG106422.jpg, with no retouching or generated content. CSS displays the unchanged image as a square with straight corners and top-centered positioning. Its width matches the publication figures: 220px on desktop, 180px at 40.001–52rem, and min(100%, 320px) on mobile up to 40rem. Previous portrait assets are retained. Set `author.avatar` in `src/config.ts` to change the image. To enable a section, populate its JSON, set its flag in `homePage.sections`, and add its anchor to `navigation.header`.

The portrait and favicon share `author.avatar`, which must point to a local image inside `public/`. Change that setting or replace the same image file, then run `npm run build` or push normally: the build automatically creates a transparent circular PNG and updates its content-hashed icon URL. The original image stays unchanged and unretouched; no second icon image or committed `dist/` output is needed.

See [the content guide](docs/CONTENT.md) for supported record formats. `README.en.md` is retained upstream template documentation; this README describes Jian’s site. Analytics and Scholar citations are disabled. The optional Scholar workflow has no recurring schedule.

The owner replaced the Research interests section with **Publications**. It displays verified papers without year group headings. Each entry begins with a separate venue and year line: conference labels such as `NeurIPS 2026` use 16px bold blue, while preprints such as `Preprint · arXiv 2026` use 16px regular muted text. The black bold title appears on the next line, followed by the full author list with only Jian Xu bolded. Titles and figures link to verified paper destinations. No Paper/Code/Project button row is displayed; verified resource URLs remain in the data for possible future use. The standalone Scholar profile link below the list remains omitted. The Research Projects section and its header navigation link are also hidden at the owner's request.

The content container is at most 1032px including 16px side padding, leaving 1000px for content. Body and publication titles are 17.6px Linux Biolinum, with bold titles and small-cap section headings. Links use `#145DA0` on `#ffffff`. Publication rows have a 220px original figure and a 28px text gap; figures move above text at widths up to 40rem and retain their complete content and natural proportions. The square homepage portrait floats on the left so the biography can wrap beside and underneath it, then stacks above the biography on mobile; the generated favicon remains circular.

Education and work are displayed together in **My journey**, newest first, after **Publications**. The header navigation follows the same order: About, Publications, Journey. Dates, roles and qualifications remain in their original data files. University of Electronic Science and Technology of China is displayed in full, without an abbreviation. Each entry also sets `startYear` for ordering, `displayName`, `logo`, `logoStyle`, `url`, and `current`. A small Education or Experience text label appears beside each date, derived from whether the record comes from `education.json` or `experience.json`. The line-and-node rail connects entries in chronological order; it does not imply continuous employment or enrollment between the stated dates. Older `#experience` and `#education` links still lead to the timeline.

The hero shows the name, a concise biography, and `E-mail: jianxu.ac@gmail.com` as a direct mailto link. The research wording is: "My research interests lie in **spatial intelligence** and **model efficiency**. My current work focuses on geometric challenges and inference efficiency in world models, particularly those for robotics." Work and education stay in the journey timeline. Its first sentence replaces the repeated role subtitle. The name sits above the square portrait and biography. The portrait floats left at 220px on desktop and 180px at 40.001–52rem; the biography and contact remain in normal flow and wrap beside and below it. Up to 40rem, the portrait stacks above the biography at min(100%, 320px). These widths match the publication figures. The biography comes from `src/data/intro.md` and is controlled by `homePage.sections.aboutMe`. Google Scholar and any supplied LinkedIn profile appear as small, labeled icons beside the email and open in a new tab. Missing profile URLs remain hidden. Personal GitHub and the entire footer stay hidden.

## Local development

```sh
npm ci
npm run dev -- --host 127.0.0.1
npm run build
npm run preview -- --host 127.0.0.1
```

The current Astro 5 template uses Node 20.20 or compatible newer Node. Builds produce a static `dist/` directory. No runtime server, database, analytics service or API key is needed by the page.

## Hosting

Source has been pushed to `main` in [open-jian/open-jian.github.io](https://github.com/open-jian/open-jian.github.io). Both `site.url` in `src/config.ts` and `site` in `astro.config.mjs` target `https://open-jian.github.io`, using the default `/` base. `.github/workflows/deploy.yml` builds and deploys `dist/` through GitHub Actions on pushes to `main` or a manual trigger. GitHub Pages must use GitHub Actions as its source. After deployment, verify workflow completion and that the target URL serves the expected page.

The separate [ChatGPT Sites deployment](https://jian-xu.lovexujian1995.chatgpt.site) remains **public**, as requested by the owner on December 9, 2026; `.openai/hosting.json` stores its nonsecret project identity and points to `dist/`. GitHub pushes and Pages deployments do not update Sites; it requires its own publication step. Local builds do not publish either destination. Preserve Sites public access unless the owner requests a change.

## Template and tooling

Based on Feiye by Zhou Zenghui, MIT licensed. Keep `LICENSE`, this attribution, and all bundled font notices. The visible footer, including the copyright line and template link, is disabled at the owner's request with `site.showFooter: false`. Linux Biolinum regular/bold/italic comes unchanged from the official Linux Libertine 5.3.0 release, with SIL OFL 1.1, GPL with font exception, and license notices in `public/fonts/LinBiolinum-*.txt`. Preserve inherited font licenses as well; the template license does not relicense fonts or paper figures.

The inherited Astro 5 dependency tree currently has npm audit findings in development/build tooling. This deployment serves static files and does not ship Astro’s development server or image endpoint. Keep development preview on loopback and review a major Astro/Node upgrade before adding server features or processing untrusted image files.
