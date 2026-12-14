# Organization logos

These marks identify the owner's education and past employment. They do not imply sponsorship or endorsement. Marks remain owned by their respective organizations. Assets are served locally as transparent, path-based SVGs; no raster images are embedded. Source geometry is preserved. Cleanup, color matching and symbol selection are documented below.

| Local asset | Original asset | Source |
| --- | --- | --- |
| `public/images/organizations/uta.svg` | [Institutional logo vector archive](https://vectorseek.com/wp-content/uploads/2023/08/University-Of-Texas-Arlington-Logo-Vector.zip) | [VectorSeek source page](https://vectorseek.com/vector_logo/university-of-texas-arlington-logo-vector/); [UTA logo standards](https://www.uta.edu/administration/mme/brand-standards/logo-design-identity/logo-signature-system) |
| `public/images/organizations/ringcentral.svg` | [R icon vector](https://companieslogo.com/img/orig/RNG-8afd6470.svg) | [RingCentral logo collection](https://companieslogo.com/ringcentral/logo/); compared with [official organization avatar](https://avatars.githubusercontent.com/u/6549285?v=4) |
| `public/images/organizations/alibaba.svg` | [Alibaba Group SVG](https://www.logo.wine/a/logo/Alibaba_Group/Alibaba_Group-Logo.wine.svg) | [Logo.wine source page](https://www.logo.wine/logo/Alibaba_Group); compared with [official logo resources](https://home.alibabagroup.com/en-US/resource-logos) |
| `public/images/organizations/uestc.svg` | [UESTC circular vector](https://github.com/soulteary/china-university-icon/blob/7fd68ba4aa5695bca5826820acf874bf7b2da4f0/resource/logo-circle/UESTC%20%E7%94%B5%E5%AD%90%E7%A7%91%E6%8A%80%E5%A4%A7%E5%AD%A6.svg) | soulteary's university icon collection, crediting designer pluwen; compared with [official emblem](https://news.uestc.edu.cn/images/1.png) |
| `public/images/organizations/nanchang.svg` | [Nanchang vector](https://github.com/RoboMaster/university_logos/blob/3d645fc89869707bd7df8dba0f7e4bbcc4a60e14/Nanchang_University/svg/logo_blue.svg) | RoboMaster university logo collection; compared with [official emblem](https://www.ncu.edu.cn/images/xhxx_i1.png) |

## SVG preparation

- **UTA:** Selected the existing institutional A-and-star symbol from the vector lockup and fitted its viewBox, retaining its original paths and colors. The university name is written beside it in the timeline.
- **RingCentral:** Retained the orange outline and blue R paths, removed the separate white interior fill and explicitly used the original outline's inner cutout. Corners and the space inside the outline are transparent.
- **Alibaba:** Selected the original emblem paths from the horizontal logo, retained their transform and orange color, and fitted the viewBox. The company name is written beside it in the timeline.
- **UESTC:** Retained all 18 original paths and transforms, removed the external DTD and fitted the viewBox to the emblem. Blue fills are matched to the official reference PNG's dominant `#035DA5`; this is a sampled color, not a claimed official brand specification. Original orange and internal white emblem details remain.
- **Nanchang:** Removed Adobe private metadata and its nonrendering `foreignObject`, retaining every path and ellipse. The vector's blue is matched to the official PNG's dominant navy `#1E2B55`; internal white emblem details remain.

The university vector collections are third-party sources, not official SVG distributions. The soulteary collection uses CC0; the RoboMaster collection explicitly reserves each university's logo rights. VectorSeek supplies marks for personal, editorial and identification use. These collection terms do not transfer the underlying trademark rights. The five SVGs are checked for embedded bitmaps, scripts and external dependencies before publication.

The logo resources have their own trademark and usage terms; the website's MIT license does not relicense these marks. Do not use the assets to imply an official university or employer website.

## Contact icons

- Google Scholar reuses the template’s existing `src/components/icons/ScholarIcon.astro`.
- LinkedIn uses the filled [Bootstrap Icons SVG](https://github.com/twbs/icons/blob/6cfbca3118744b2f112eec7620aaf6fd0ec11465/icons/linkedin.svg), copied into `src/components/icons/LinkedInIcon.astro` with decorative-image accessibility attributes. Original vector geometry and `currentColor` are preserved. The complete upstream MIT copyright and permission notice is included at `public/licenses/bootstrap-icons.txt` and distributed with the site.
- Both symbols render at 20px within 28px links beside the email, inherit the page’s blue link color, and use accessible names, hover titles, and keyboard focus outlines.
