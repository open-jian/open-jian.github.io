# Content & Authoring Guide

This is Jian Xu's personalized English homepage. Source is published on branch `main` of [open-jian/open-jian.github.io](https://github.com/open-jian/open-jian.github.io). Edit verified content, build locally, and review before pushing. The GitHub Actions workflow targets `https://open-jian.github.io`; Verify workflow completion and the published page after deployment. The public ChatGPT Sites deployment is independent: GitHub pushes do not update it. Local edits and builds do not publish either destination.

## Files and configuration

| Content | File |
| --- | --- |
| Identity, links, URL, section visibility | `src/config.ts` |
| Biography | `src/data/intro.md` |
| Publications | `src/data/publications.json` |
| Paper verification / figure provenance | `docs/PUBLICATION-SOURCES.md`, `docs/PUBLICATION-IMAGES.md` |
| Education / experience | `src/data/education.json`, `src/data/experience.json` |
| Combined timeline | `src/components/Timeline.astro` |
| Organization logos and provenance | `public/images/organizations/`, `docs/LOGO-SOURCES.md` |
| Appearance / fonts | `src/styles/global.css`, `public/fonts/` |

The single page is `src/pages/index.astro`. Preserve About → Publications → My journey and header anchors `/#about`, `/#publications`, `/#journey`. Research interests and projects remain hidden; other unprovided sections stay empty and disabled.

Keep `site.url` consistent with `site` in `astro.config.mjs`. Both are configured for the GitHub Pages target `https://open-jian.github.io`, using the default `/` base for this user site. Empty social fields are hidden. The owner requested removal of the entire footer: keep `site.showFooter` and `site.showTemplateCredit` false. Preserve attribution and licenses in the repository. Analytics is disabled with an empty `site.analyticsId`.

## Hero and portrait

Name lives in `homePage`; email and `avatar` live in `author`. The biography comes from `src/data/intro.md`, is controlled by `homePage.sections.aboutMe`, and appears only once. Write current identity and research only. Preserve the research wording: "My research interests lie in **spatial intelligence** and **model efficiency**. My current work focuses on geometric challenges and inference efficiency in world models, particularly those for robotics." Prior work and education belong in the journey timeline rather than the introduction. The role is in the biography, so the configured subtitle is not displayed. Show the full email address directly as a mailto link. Show Google Scholar and LinkedIn as compact accessible icons beside the email, with descriptive labels and new-tab links. `author.googleScholar` contains the owner's confirmed Scholar URL, and `author.linkedin` is the owner-supplied `https://www.linkedin.com/in/jian-xu-a1899a285/`. Empty profile URLs remain hidden; never infer a different LinkedIn account. GitHub and the entire footer stay hidden.

Use `public/images/jian-seaside-circle.jpg`, the owner's seaside photo framed like the Google Scholar head-and-shoulders avatar on December 13, 2026. The source is WechatIMG106422.jpg. After applying its EXIF orientation, the 4284×5712 image is cropped at left=2300, top=2700, width=1000, height=1000 with no enlargement. Only cropping and JPEG encoding are applied; no retouching, color adjustment, sharpening, or generated reconstruction. Keep the previous half-body and full-body avatar assets. Display the unchanged source as a square with `border-radius: 0`, `object-fit: cover`, and `object-position: center top`. Keep the natural face and original source. Place the name above the content. Match the portrait width to the publication figures: 220px on desktop, 180px at 40.001–52rem, and min(100%, 320px) up to 40rem. It floats left above 40rem and stacks above the biography on mobile. This homepage display change does not alter the circular favicon. Keep biography and contact in normal block/inline flow, with only the icon group using inline-flex. The outer hero uses flow-root to contain the float before Publications. This replaces the earlier right-hand portrait grid and edge-alignment rule.

The favicon uses the same `author.avatar` source as the portrait. Configure it as a local URL rooted in `public/` (for example, `/images/jian-seaside-circle.jpg`), not a remote image URL. After changing the setting or replacing the same filename, `npm run build` and the normal push deployment automatically generate a transparent circular 64px PNG and update its content-hashed address. `src/utils/avatar-favicon.ts` and `src/pages/favicon/[hash].png.ts` handle generation; the original image remains unchanged and unretouched. No second icon image needs manual maintenance, and generated `dist/` files should not be committed.

## Publications

Keep the five verified entries and complete author order, bolding only Jian Xu. Follow status and exclusion decisions in `PUBLICATION-SOURCES.md`. The enclosing `sections[].heading` supplies the four-digit year for each venue line; omit year group headings and keep the year out of `venue`. Render venue and year on a separate line above the title. Conference labels such as `NeurIPS 2026` use 16px bold blue. Entries with `venue: "arXiv"` display `Preprint · arXiv 2026` in 16px regular muted text; this does not change their publication status. Follow with the black bold title and authors. Allow natural wrapping and do not repeat the venue inside the title or below the authors. This replaces the inline bracketed-prefix layout.

Example record in the `2024` section:

```json
{
  "title": "DAF-Net: A Dual-Branch Feature Decomposition Fusion Network with Domain Adaptive for Infrared and Visible Image Fusion",
  "venue": "arXiv",
  "authors": "**Jian Xu**, Xin He",
  "link": "https://arxiv.org/abs/2409.11642",
  "code": "https://github.com/xujian000/DAF-Net",
  "image": {
    "src": "/images/publications/daf-net.png",
    "alt": "DAF-Net network overview with infrared and visible inputs, shared feature encoders, detail and base branches, MK-MMD alignment, fusion layers, and a decoder.",
    "width": 1600,
    "height": 900
  }
}
```

- `link` is the verified paper destination for the title and figure links. CC-GS uses its official NeurIPS paper/poster record; arXiv entries use their abstract records. Do not label lab listings as direct Paper/PDF resources.
- `code` and `project` are optional verified resource URLs that may remain in the data for future use, even though no resource buttons are displayed. Currently verified code URLs exist only for Gaussians on a Diet and DAF-Net; no project URL is verified, so omit that field.
- `image` contains a local URL, descriptive alt text, and intrinsic pixel dimensions. Preserve the complete scientific figure and natural aspect ratio. Record its source version, URL, extraction, and checksum in `PUBLICATION-IMAGES.md`; do not redraw, fabricate, stretch, or substitute unrelated images.
- `paperId` is an optional Scholar `author_pub_id`. Citation fetching remains disabled.

The latest owner request keeps title and figure links while hiding the entire Paper/Code/Project resource-button row. This replaces the earlier request to show resource buttons. Keep the standalone Scholar link below the list omitted. Use `arXiv` for verified arXiv preprints and `Preprint` for other preprints; never infer conference acceptance from submission.

## My journey and optional sections

Education and experience remain in separate JSON files and merge by `startYear`. Preserve exact dates, roles, degree levels, fields, and gaps; retain `displayName`, `logo`, `logoStyle`, `url`, and `current` as applicable. Each desktop entry shows organization and date, with a small plain-text Education or Experience label beside the date, then degree/role and field/department separated by a comma. Derive the label from the source JSON: `education.json` supplies Education and `experience.json` supplies Experience. Preserve the chronological line-and-node rail. Display University of Electronic Science and Technology of China in full, without the UESTC abbreviation. Long content wraps naturally on mobile. Logos remain compact transparent SVG paths; see `LOGO-SOURCES.md`.

Enable optional sections only when requested: populate actual data, set the flag in `homePage.sections`, and add the appropriate anchor. News, if enabled, shows the newest five records; `date` accepts `YYYY.MM` or `YYYY`, `text` is required, and `link`, `linkText`, `suffix`, and `detail` are optional. Other sections follow their existing JSON shapes. Use plain `&`, not `&amp;`, in data headings.

## Design and fonts

The active family is self-hosted Linux Biolinum regular, bold, and italic (`LinBiolinum_Rah.ttf`, `LinBiolinum_RBah.ttf`, `LinBiolinum_RIah.ttf`). Body and publication titles are 17.6px; titles use bold with normal capitalization, while headings use `font-variant-caps: small-caps`. Journey dates use 16px with lining/tabular numerals. Preserve font licenses and repository attribution to Feiye; see `DESIGN-SOURCES.md`.

Use pure white `#ffffff`, blue `#145DA0` links, and left-aligned text. The 1032px maximum container includes 16px padding per side, leaving 1000px of content. Publication rows have a 220px figure column and 28px gap; figures move above text up to 40rem. Keep figures square-cornered and proportional, with no card backgrounds or shadows. Do not shrink or truncate long author lists.

## Build, hosting, and citations

Use Node 20.20 or compatible newer Node:

```sh
npm ci
npm run build
npm run preview -- --host 127.0.0.1
```

Review desktop/mobile wrapping, full author lists, image proportions, and links. The build produces `dist/`. Source is on `main` in [open-jian/open-jian.github.io](https://github.com/open-jian/open-jian.github.io). `.github/workflows/deploy.yml` runs `npm ci` and `npm run build`, uploads `dist/`, and deploys with `actions/deploy-pages` on pushes to `main` or a manual trigger. GitHub Pages must use GitHub Actions as its source. Verify workflow completion and the published page after deployment; a successful source push alone does not confirm publication. No custom-domain CNAME is supplied.

`.openai/hosting.json` identifies the separate public Sites project at `https://jian-xu.lovexujian1995.chatgpt.site`; keep its access setting unless the owner requests a change. Updating Sites requires its own publication step. A GitHub push or Pages deployment does not update Sites, and a local build does not publish either destination.

Scholar citation fetching is off: `googleScholar.enabled` is false and `statsUrl` is empty. The crawler workflow has only a manual trigger. If later requested, configure `GOOGLE_SCHOLAR_ID`, run the workflow, set the resulting citation JSON URL and paper IDs, then enable it. Do not add a recurring schedule implicitly.
