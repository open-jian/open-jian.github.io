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

Confirmed by the owner: **JIAN XU**, Ph.D. student in **Computer Science and Engineering (CSE) at the University of Texas at Arlington**, enrolled **Jan 2025 – Present**, with research interests in **spatial intelligence and model efficiency**. Current work focuses on **geometric consistency and inference efficiency in world models for robotics**. Public email: **jianxu.ac@gmail.com**. Earlier education: master's degree in **Communication and Information Systems**, **University of Electronic Science and Technology of China (UESTC)**, **Sep 2017 – Jun 2020**; bachelor's degree in **Communication Engineering**, **Nanchang University**, **Sep 2013 – Jun 2017**. The owner confirmed the degree levels; specific degree designations such as M.Sc. or B.Eng. have not been assumed. The verified Scholar identity is `uDWttbcAAAAJ`; Scholar and the owner-supplied [LinkedIn profile](https://www.linkedin.com/in/jian-xu-a1899a285/) are linked beside the email. Personal GitHub remains hidden. Five publication records are cross-checked against primary arXiv and lab/coauthor pages; source notes and access limits are recorded in `docs/PUBLICATION-SOURCES.md`. No citation counts are imported. Confirmed work experience: **JavaScript Software Engineer at RingCentral**, **Jul 2021 – Jan 2024**; **Java Backend Developer at Alibaba Group**, **Jun 2020 – Jul 2021**. No seniority or achievements have been inferred. The owner supplied a portrait photo; CV is pending. Other empty CV sections are hidden, and their data files contain no sample achievements.

The hero uses the owner-supplied photo at `public/images/jian-half-body.jpg`. Its source is a 500×625 half-body portrait, displayed as a square with straight corners using CSS. Top-centered cropping keeps the full head visible. The source preserves the original face, clothing, and background without retouching. Its crop rectangle is x=555, y=430, width=500, height=625 in the 1279×1706 photo; it was captured at native pixel size using a browser screenshot. Set `author.avatar` in `src/config.ts` to change the image. To enable a section, populate its JSON, set its flag in `homePage.sections`, and add its anchor to `navigation.header`.

See [the content guide](docs/CONTENT.md) for supported record formats. `README.en.md` is retained upstream template documentation; this README describes Jian’s site. Analytics and Scholar citations are disabled. The optional Scholar workflow has no recurring schedule.

The owner replaced the Research interests section with **Publications**. It displays verified papers without year group headings, using compact labels such as `[NeurIPS’26]` and `[arXiv’24]`. It distinguishes conference publications from preprints and preserves the full author order with Jian Xu highlighted. Titles and figures link to verified paper destinations. Compact Paper links and the two verified Code links are displayed; no Project destination is currently verified. This latest request replaces the earlier title-only rule. The standalone Scholar profile link below the list remains omitted. The Research Projects section and its header navigation link are also hidden at the owner's request.

The content container is at most 1032px including 16px side padding, leaving 1000px for content. Body and publication titles are 17.6px Linux Biolinum, with bold titles and small-cap section headings. Links use `#145DA0` on `#ffffff`. Publication rows have a 220px original figure and a 28px text gap; figures move above text at widths up to 40rem and retain their complete content and natural proportions. The square portrait floats on the left so the biography can wrap beside and underneath it.

Education and work are displayed together in **My journey**, newest first, after **Publications**. The header navigation follows the same order: About, Publications, Journey. Dates, roles and qualifications remain in their original data files. Each entry also sets `startYear` for ordering, `displayName`, `logo`, `logoStyle`, `url`, and `current`. The line connects entries in chronological order; it does not imply continuous employment or enrollment between the stated dates. Older `#experience` and `#education` links still lead to the timeline.

The hero shows the name, a concise biography, and `E-mail: jianxu.ac@gmail.com` as a direct mailto link. The biography distinguishes current identity and broad interests (spatial intelligence and model efficiency) from current work on geometric consistency and inference efficiency in world models for robotics. Work and education stay in the journey timeline. Its first sentence replaces the repeated role subtitle. The name sits above a square portrait whose width and text gap match the publication rows: 220px/28px on desktop and 180px/20px at 40.001–52rem. Biography and contact align with the publication text column. Up to 40rem, the portrait and text stack with the same min(100%, 320px) image width and 12px gap as the publications. The biography comes from `src/data/intro.md` and is controlled by `homePage.sections.aboutMe`. Google Scholar and any supplied LinkedIn profile appear as small, labeled icons beside the email and open in a new tab. Missing profile URLs remain hidden. Personal GitHub and the entire footer stay hidden; publication Code links remain.

## Local development

```sh
npm ci
npm run dev -- --host 127.0.0.1
npm run build
npm run preview -- --host 127.0.0.1
```

The current Astro 5 template uses Node 20.20 or compatible newer Node. Builds produce a static `dist/` directory. No runtime server, database, analytics service or API key is needed by the page.

## Hosting

The existing [ChatGPT Sites deployment](https://jian-xu.lovexujian1995.chatgpt.site) is **public**, as requested by the owner on December 9, 2026; `.openai/hosting.json` stores its nonsecret project identity and points to `dist/`. A local build does not publish a revision. Preserve public access unless the owner requests a change. Source is also retained locally for a possible later GitHub Pages deployment.

For a GitHub user site, use a repository named `open-jian.github.io`, set both `site.url` in `src/config.ts` and `site` in `astro.config.mjs` to its final URL, and select GitHub Actions as the Pages source. The included Pages workflow builds on pushes to `main`. No GitHub repository has been created or pushed by this setup. A project subpath requires additional base-path changes described in the content guide.

## Template and tooling

Based on Feiye by Zhou Zenghui, MIT licensed. Keep `LICENSE`, this attribution, and all bundled font notices. The visible footer, including the copyright line and template link, is disabled at the owner's request with `site.showFooter: false`. Linux Biolinum regular/bold/italic comes unchanged from the official Linux Libertine 5.3.0 release, with SIL OFL 1.1, GPL with font exception, and license notices in `public/fonts/LinBiolinum-*.txt`. Preserve inherited font licenses as well; the template license does not relicense fonts or paper figures.

The inherited Astro 5 dependency tree currently has npm audit findings in development/build tooling. This deployment serves static files and does not ship Astro’s development server or image endpoint. Keep development preview on loopback and review a major Astro/Node upgrade before adding server features or processing untrusted image files.
