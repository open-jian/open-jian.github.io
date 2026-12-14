# Design and font sources

Verified 2026-12-09. The owner requested typography, layout, publication teasers, and resource links inspired by [Hsueh-Ti Derek Liu's homepage](https://www.dgp.toronto.edu/~hsuehtil/). No reference-author portrait or publication image is reused.

## Reference and adaptation

The [reference stylesheet](https://www.dgp.toronto.edu/~hsuehtil/style.css) uses Linux Biolinum for body/publication text and Linux Biolinum Capitals for headings/navigation. Browser inspection confirmed these fonts actually render. Body text is 17.6px, titles are bold at that size, and publication line-height is 1.3. Resource links use blue `#145DA0` outlines. Figures preserve natural proportions and align above/beside bibliographic text.

Jian's adapted design uses pure white, a maximum 1032px container including 16px side padding (1000px content), 17.6px body/title text, 220px publication figures, and a 28px figure/text gap. Headings use Biolinum's real small-cap glyphs through `font-variant-caps: small-caps`. At widths up to 40rem, figures stack above text. The unchanged owner-supplied photo at `public/images/jian-seaside-circle.jpg` is displayed as a square with straight corners, below the name. Its width matches the publication figures: 220px on desktop, 180px at 40.001–52rem, and min(100%, 320px) at widths up to 40rem. It floats left above 40rem so the biography can wrap beside and below it, then stacks above the biography on mobile. The automatically generated favicon remains a separate circular rendering of that same source. The hero shows a visible email address with Scholar and LinkedIn icons. My journey retains its chronological line-and-node rail; each date has a small Education or Experience text label derived from the record's source JSON.

The reference's fixed dark menu, blue outer page, justified text, and missing mobile viewport behavior are not part of this adaptation. Jian's site retains its existing About/Publications/Journey structure and uses deliberate responsive wrapping.

## Linux Biolinum

Unmodified fonts were extracted from the Linux Libertine project's [official 5.3.0 release](https://sourceforge.net/projects/linuxlibertine/files/linuxlibertine/5.3.0/) and [TTF archive](https://downloads.sourceforge.net/project/linuxlibertine/linuxlibertine/5.3.0/LinLibertineTTF_5.3.0_2012_07_02.tgz), dated 2012-07-02.

| Local file in `public/fonts/` | Face | SHA-256 |
| --- | --- | --- |
| `LinBiolinum_Rah.ttf` | Regular | `f7140084369db686c71e522f0e8de148f0f3f429310376d5f52325a9f0955ba5` |
| `LinBiolinum_RBah.ttf` | Bold | `4e0c3301a562f9f5a75e5eb59e35a3505cd374184df939afc80778242b4fd2f5` |
| `LinBiolinum_RIah.ttf` | Italic | `cf25abdd264845316969e49d1631dd5c2014652844135c8c59e33202919940a4` |

All contain `smcp` and `c2sc` OpenType features. Font binaries retain their original upstream filenames and bytes; no conversion or subsetting was performed. Archive SHA-256: `24a593a949808d976850131a953c0c0d7a72299531dfbb348191964cc038d75d`.

Copyright © 2003–2012 Philipp H. Poll. The upstream fonts are offered under SIL Open Font License 1.1 and additionally GPL v2 or later with the font exception. Bundled notices are `LinBiolinum-OFL-1.1.txt`, `LinBiolinum-GPL.txt`, and `LinBiolinum-LICENCE.txt`. Reserved font names are “Linux Libertine” and “Biolinum”. Keep these notices and the inherited font license files. Feiye's MIT license does not relicense fonts or paper figures.

The site remains based on [Feiye by Zhou Zenghui](https://github.com/MaxwelsDonc/feiye); its MIT `LICENSE` and footer credit are retained.
