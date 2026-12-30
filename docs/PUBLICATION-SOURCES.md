# Publication sources

Verified on 2026-12-09. These records were checked individually; this is not a complete live Google Scholar export.

## Identity and discovery

- Owner-supplied Scholar profile: https://scholar.google.com/citations?user=uDWttbcAAAAJ . Direct access returned HTTP 429, so collection stopped there; no CAPTCHA or access restriction was bypassed.
- https://www.alphaxiv.org/@jian-xu-8 links to that exact Scholar ID and groups Gaussians on a Diet, Splaxel, and ClunoGS. Used for identity/discovery, not citation counts or definitive author order.
- https://yuede.github.io/lab/ and https://noodle-lab.github.io/team/ identify Jian Xu with Nanchang University and UESTC education, matching the owner's supplied background.
- Dates in the personal timeline remain those supplied by the owner. Lab joining dates are not treated as Ph.D. enrollment dates.

## Published records on the homepage

| Entry | Year / status | Primary verification | Link treatment |
| --- | --- | --- | --- |
| CC-GS: Low-Memory 3D Gaussian Splatting Training via CPU-GPU Block-Wise Context Compositing | NeurIPS 2026 | https://neurips.cc/Downloads/2026 ; https://neurips.cc/virtual/2026/loc/atlanta/poster/154162 ; https://yuede.github.io/full_publications/ ; https://noodle-lab.github.io/publications/ ; https://web.cels.anl.gov/~sdi/ | The title and figure link to https://neurips.cc/virtual/2026/poster/154162, the exact destination linked under this title in the official Downloads index. Ordinary public HTTP followed its redirect to the Atlanta poster page and returned 200; the full title and all nine authors match. The web research tool could not retrieve the individual page, but direct HTTP verification succeeded without authentication or bypassing restrictions. |
| ClunoGS: Compact Language 3D Gaussian Splatting via Unified Optimization | 2026, arXiv preprint, submitted October 21 | https://arxiv.org/abs/2610.30013 | Current arXiv record; exact author order from its metadata. |
| Splaxel: Efficient Distributed Training of 3D Gaussian Splatting for Large-scale Scene Reconstruction via Pixel-level Communication | 2026, arXiv preprint, first submitted June 17 | https://arxiv.org/abs/2606.18588 ; https://arxiv.org/html/2606.18588v2 | Uses the current v2 author list, which includes Jian Xu, Siyi Wu, and Yangming Zhang. Older indexes omit them. |
| Gaussians on a Diet: High-Quality Memory-Bounded 3D Gaussian Splatting Training | 2026, arXiv preprint, submitted April 21 | https://arxiv.org/abs/2604.20046 ; https://github.com/JianWang-CMU/Gaussians-on-a-Diet | The title and figure link to the arXiv record. The code URL is kept in the data. An old under-review ICLR PDF is not evidence of acceptance. |

Full author order is preserved and only Jian Xu is bolded. No equal-contribution or corresponding-author markers are inferred. Entries remain newest first; within 2026 the conference entry precedes the October, June, and April preprints. Each entry shows its venue and year on a separate line above the title. No citation counts are imported and the Scholar crawler remains disabled.

## Figures and resource links

All four entries have original paper figures with sources, versions, extraction details, dimensions, and checksums in [PUBLICATION-IMAGES.md](PUBLICATION-IMAGES.md). CC-GS uses Figure 1 from the owner's authored manuscript dated 2026-10-30, replacing the prior poster crop. Figures preserve complete scientific content and natural proportions.

Titles and figures link to the papers. Only Gaussians on a Diet has a verified code URL. CC-GS uses its official NeurIPS record; the poster QR points to that record. Direct OpenReview forum/PDF retrieval was blocked and is not used as a claimed verified PDF link.

## Owner-requested exclusions

Omit DAF-Net (arXiv 2409.11642) from the homepage so the selection focuses on 3D Gaussian Splatting.

The owner requested removal of **Static by Construction: Ahead-of-Time Megakernels for Real-Time Causal World Models** on 2026-12-09. Keep it out of the homepage list unless the owner asks to restore it.

## Excluded conflicting record

FLARE (https://arxiv.org/abs/2507.01224v1) names Jian Xu in its historical July 2025 v1 author list. The current v3 (https://arxiv.org/abs/2507.01224) and lab's ASP-DAC 2027 listing do not. It is therefore omitted from the current homepage; do not silently restore historical authors against the current paper or claim ASP-DAC credit. Ask the owner about a separately labeled historical-version entry if needed.

## Maintenance

- Edit `src/data/publications.json`; the visible list is not fetched from Scholar during page loads.
- Replace a title's lab/publication-record destination only once the direct paper URL is verified.
- Keep the Paper, Code and Project buttons hidden. Keep the standalone Scholar profile link below the list omitted.
- The owner prefers the concise label **arXiv** for verified arXiv records and **Preprint** for preprints without an arXiv link. Do not relabel them as conference or journal publications without primary-source confirmation.
- Do not infer papers from the name Jian Xu alone; it has many unrelated namesakes.
