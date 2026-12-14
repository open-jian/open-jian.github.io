# AGENTS.md

Jian Xu's English academic homepage, based on Feiye and Astro 5. Preserve verified personal content, template attribution in repository documentation, MIT license, and font licenses. Do not invent affiliations, achievements, publications, or missing CV details. Unprovided sections remain empty and hidden.

## Commands and architecture

- Use Node 20.20 or compatible newer Node; `npm ci`, `npm run build`, and `npm run dev -- --host 127.0.0.1` are the main commands.
- Static output is `dist/`. The single page is `src/pages/index.astro`; identity and visibility are in `src/config.ts`; shared styles are in `src/styles/global.css`.
- Content lives in `src/data/*.json` and `src/data/intro.md`. Read `docs/CONTENT.md` before editing it.
- Source is published on branch `main` of `open-jian/open-jian.github.io`. The target URL is `https://open-jian.github.io`; `.github/workflows/deploy.yml` builds and deploys through GitHub Actions on pushes to `main` or a manual trigger. Verify workflow completion and the published page after deployment; a successful source push alone does not confirm publication.
- The independent ChatGPT Sites deployment is public at `https://jian-xu.lovexujian1995.chatgpt.site`, as requested by the owner on December 9, 2026; `.openai/hosting.json` identifies that project. Preserve its public access unless the owner requests a change. GitHub pushes do not update Sites; Sites requires its own publication step. Local builds do not deploy either destination.
- No runtime server, database, blog, RSS, or content collections.

## Current design

- Pure-white `#ffffff` background; blue `#145DA0` links; left-aligned text.
- Self-hosted Linux Biolinum regular, bold, and italic in `public/fonts/LinBiolinum_*ah.ttf`; body text is 17.6px with actual 400/700 faces. Headings use `font-variant-caps: small-caps`. Publication titles retain normal capitalization and use 17.6px bold.
- Maximum container width is 1032px including 16px padding on each side, leaving 1000px for content.
- No card backgrounds or shadows. Keep scientific figures and the square homepage portrait square-cornered; only the generated favicon uses a circular mask.
- Preserve readable sizes and natural wrapping; do not justify text or truncate author lists. Design and font provenance: `docs/DESIGN-SOURCES.md`.
- This owner-requested design supersedes the earlier serif/monospace palette.

## Homepage

- Preserve visible order About, Publications, My journey; header links are About, Publications, Journey.
- Research interests and Research Projects remain hidden, including their navigation links. Other unprovided sections stay disabled.
- Keep the entire footer hidden (`site.showFooter: false`), including the copyright line and Feiye link, as requested by the owner. This supersedes the earlier visible-footer-credit preference; preserve repository attribution and license files.
- `src/components/Hero.astro` reads identity from config and biography from `src/data/intro.md`. Preserve `homePage.sections.aboutMe`; show the biography only once.
- The hero shows name, biography, then the full clickable email address. Preserve the research wording: "My research interests lie in **spatial intelligence** and **model efficiency**. My current work focuses on geometric challenges and inference efficiency in world models, particularly those for robotics." Keep prior work and education in the journey timeline, without repeating them in the biography. Do not repeat the role in a separate subtitle. Show Google Scholar and the owner's supplied LinkedIn profile as accessible icons beside the email, opening in new tabs. Leave missing profile URLs empty and hidden; never guess a LinkedIn account. Personal GitHub and the entire footer remain hidden.
- Use `public/images/jian-seaside-circle.jpg`, the owner-requested 1000×1000 head-and-shoulders crop matching the Google Scholar profile framing, added on December 13, 2026. It is cropped directly from WechatIMG106422.jpg with no retouching or generated content. Retain both previous portrait assets. Display the unchanged image as a square with `border-radius: 0`, `object-fit: cover`, and `object-position: center top`. Place the name above the portrait and biography. Match the publication-figure width: 220px on desktop, 180px at 40.001–52rem, and min(100%, 320px) at widths up to 40rem. Float it left above 40rem and stack it above the biography on mobile. Keep the automatically generated favicon circular. Apply flow containment only to the outer hero, not to its text. This owner-requested wrap layout supersedes the previous right-hand portrait and matched-edge grid. Do not replace it with a generated image or monogram.

- The favicon shares `author.avatar` with the portrait; keep it a local path inside `public/`, such as `/images/jian-seaside-circle.jpg`. Changing that setting or replacing the image at the same path regenerates a transparent circular 64px PNG with a content-hashed URL during `npm run build` and normal push deployment. Preserve the original image without retouching, do not maintain a second icon image, and do not commit generated `dist/` files.

## Publications

- Preserve the five verified entries, newest first, complete author order, and only Jian Xu bolded. Do not infer contribution markers or conference acceptance.
- Keep preprints distinct from conference papers. Omit year group headings. Give the venue and four-digit year a separate line above the paper title: conference labels such as `NeurIPS 2026` use 16px bold blue; preprints such as `Preprint · arXiv 2026` use 16px regular muted text. Keep the title black and bold on the next line, followed by authors. Allow natural wrapping; do not repeat the venue inside the title or beneath the authors. This replaces the earlier inline bracketed-prefix layout.
- Desktop rows use a 220px figure column, a 28px gap, and text. At widths up to 40rem, put the figure above the text. Show complete scientific figures at natural proportions without stretching or fabricated replacements.
- Use original paper figures rather than poster screenshots. CC-GS uses the authored manuscript's Figure 1; Splaxel uses arXiv v2 Figure 5 and DAF-Net uses arXiv v1 Figure 4, explicitly selected by the owner. Sources and processing are recorded in `docs/PUBLICATION-IMAGES.md`.
- Titles and figures link to verified paper destinations. Do not display a Paper/Code/Project resource-button row. Keep verified `code` and `project` URLs in the publication data for possible future use; missing URLs remain absent. This replaces the earlier request to show resource buttons.
- Keep the standalone Scholar link below the list omitted. Scholar citations remain disabled.
- Records: `src/data/publications.json`; authors, status, links, and exclusions: `docs/PUBLICATION-SOURCES.md`; figure provenance and processing: `docs/PUBLICATION-IMAGES.md`.
- Do not label lab listings as direct Paper/PDF resources or reuse another author's publication figures.

## My journey

- `src/components/Timeline.astro` merges education and experience by `startYear`, newest first. Preserve the owner's dates, roles, qualifications, and gaps. Display University of Electronic Science and Technology of China in full, without the UESTC abbreviation.
- Keep the line-and-node timeline and compact 32–48px institution/company logos. Sources are in `docs/LOGO-SOURCES.md`.
- Logos remain transparent, path-based SVGs with original geometry. Do not embed bitmaps in SVG wrappers or add rectangular backgrounds.
- Keep organization and date on the first line, with a small plain-text Education or Experience label beside each date, then degree/role immediately followed by field/department, separated by a comma. Derive the label from whether the record comes from `education.json` or `experience.json`; preserve the chronological rail. Allow full dates and long text to wrap on mobile.
- Journey text and dates use Linux Biolinum; dates retain lining/tabular numerals at 16px. Preserve close line and entry spacing.

## Optional features

- Optional simple sections can retain the shared `.row` structure.
- `paperId` is optional; citation counts require `googleScholar.enabled`. Keep it false unless requested.
- Analytics remains disabled. Do not add recurring schedules implicitly.
