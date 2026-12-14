# Publication image sources

Verified 2026-12-09. Each teaser is an original scientific figure from the corresponding paper. Figures keep their complete content and natural proportions; none is generated or borrowed from the design reference. Alt text describes the figure, not a replacement scientific claim.

All local files below are in `public/images/publications/`.

| Paper / file | Source and figure | Dimensions | Processing |
| --- | --- | --- | --- |
| CC-GS — `cc-gs.png` | Figure 1 from the owner's authored manuscript dated 2026-10-30, verified against page 2 of its compiled PDF. Original vector asset: `figures/teaser.pdf`; exact source below. [Official paper record](https://neurips.cc/virtual/2026/loc/atlanta/poster/154162). | 1664×656 | PyMuPDF rendered the entire 416×164 pt figure PDF at 4× on white. All labels, diagrams, and comparison panels are preserved, without cropping or redrawing. Replaces the previous poster crop. |
| ClunoGS — `clunogs.png` | [arXiv v1 Figure 1](https://arxiv.org/html/2610.30013v1#S0.F1); [original PNG](https://arxiv.org/html/2610.30013v1/01_teaser_qualitative_draft.png). Semantic feature visualizations comparing sequential pipelines and unified optimization. | 2010×866 | Original PNG bytes, unchanged. |
| Splaxel — `splaxel.png` | [arXiv v2 Figure 5](https://arxiv.org/html/2606.18588v2#S3.F5); [original PNG](https://arxiv.org/html/2606.18588v2/motivation-naive-solution.png). Two Small City Street views comparing ground truth, opacity-based Gaussian filtering, and regular training with unbounded Gaussians. | 1140×514 | Original PNG bytes, unchanged; all six panels and column labels preserved. Figure 5 explicitly selected by the owner, replacing Figure 1. |
| Gaussians on a Diet — `gaussians-diet.png` | [arXiv v2 PDF](https://arxiv.org/pdf/2604.20046v2), Figure 1, page 1; [HTML figure context](https://arxiv.org/html/2604.20046v2#S0.F1). Render comparisons and peak-memory/quality plot. | 1924×568 | PyMuPDF rendered the complete figure at 4× using crop `[59, 356, 540, 498]` PDF points. Comparison images, labels, and scatter plot preserved; surrounding prose and caption excluded. PDF used because HTML splits the figure into a PNG and an SVG plot. |
| DAF-Net — `daf-net.png` | [arXiv v1 Figure 4](https://arxiv.org/html/2409.11642v1#S3.F4); [original PNG](https://arxiv.org/html/2409.11642v1/big.png). Infrared-visible image-fusion comparison, including source images and DAF-Net results. | 1581×643 | Original PNG bytes, unchanged; all ten panels, method labels, and magnified detail insets preserved. Figure 4 explicitly selected by the owner, replacing Figure 1. |

## Integrity

| File | SHA-256 |
| --- | --- |
| `cc-gs.png` | `962b65b928cd91ae9b35fb4de941e2e03c892a5fbc80c27d72bcee33a06d2e06` |
| `clunogs.png` | `f8fc4a9bf42cf691f5e86f2b28cdf96e237c5b63200f2f3c1624fe9895e49353` |
| `splaxel.png` | `516b185b4bd4367fbbd44b0d9eccb8d84f4ec32928662e37465c0c9c580cca6c` |
| `gaussians-diet.png` | `b47598767d208ec5e72630b6b056044eb0881a343a3eafa27359ecc8e2642bd0` |
| `daf-net.png` | `ebb7155ab1ed7754bb5978c7edf5b0683185c11137e8cf80ce36576fab01c8d3` |

## CC-GS manuscript provenance

- Original figure: `/home/jian/Documents/Codex/2026-10-13/hello/ccgs_figure_title_20261030/paper/figures/teaser.pdf`.
- Source SHA-256: `0b1fd6cee43a537aac747603879d12655174f13fbc29240c3b118e5ddc1619cc`.
- The adjacent `main.pdf` is a 24-page authored manuscript. Its first page matches the exact homepage title and all nine authors; page 2 contains Figure 1 and the corresponding caption about capacity-bounded block training and cached context.
- This is an original figure from the owner's manuscript, not an image downloaded from the current OpenReview PDF. Exact equivalence of this manuscript to the final published version has not been established. The earlier anonymous-template copy under `JiansPaperWriting` was not used.
- Only the rendered figure is included in the site; the full manuscript and private attachments are not copied or published.

Paper links point to the official NeurIPS record or arXiv abstract. Code is verified only for [Gaussians on a Diet](https://github.com/JianWang-CMU/Gaussians-on-a-Diet) and [DAF-Net](https://github.com/xujian000/DAF-Net). No separate Project destination was verified. CC-GS's poster QR code resolves to its official NeurIPS record; it is not evidence of a code repository. See `PUBLICATION-SOURCES.md` for author/status verification and exclusions.

Keep figures proportional in CSS and update these provenance records when changing an asset. The paper authors retain their figure rights; the template MIT license does not relicense these images.
