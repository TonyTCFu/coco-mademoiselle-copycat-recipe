import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry text for the Coco Mademoiselle copycat recipe bounty (gate: 1-800 chars).
const entryText = `Parisian Morning — an original inspired-by blend, not the brand formula.
You need: 9 small essential or fragrance oils, a 30ml glass spray bottle, perfumer's alcohol, a pipette.
Top: sweet orange 18 drops, bergamot 14.
Heart: rose 16, jasmine 12, lychee fragrance oil 6.
Base: patchouli 14, white musk 8, vetiver 6, vanilla 6. (100 drops, about 5ml)
Mix base first, then heart, then top, swirling between layers. Add 20ml perfumer's alcohol (about 20% strength) and shake 30 seconds.
Rest in a dark cupboard 3-4 weeks, shaking every few days. The citrus softens and a clean patchouli-rose heart takes over, bright over a soft musky base.
Patch-test on your inner elbow first; keep off broken skin and out of sunlight.`;

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entryText, "utf8");
