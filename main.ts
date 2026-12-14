// Writes the Coco Mademoiselle inspired-by recipe to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry text for the Coco Mademoiselle copycat recipe bounty (gate: 1-800 chars).
const recipeText = `Citrus Rose, Weekend Edition — an original inspired-by blend, not the brand formula.
You need: 9 small oils, a 30ml spray bottle, perfumer's alcohol, a pipette.
1. Base first, straight into the bottle: patchouli 12 drops, white musk 10, vetiver 6, vanilla 6.
2. Heart next: rose 18, jasmine 12, lychee fragrance oil 6.
3. Top last: sweet orange 18, bergamot 12. (100 drops total, about 5ml)
4. Add 20ml perfumer's alcohol, cap, and shake 30 seconds. Rest 48 hours in a dark cupboard, shaking once a day — no long maceration needed.
Bright Sicilian citrus opens, then a clean rose-jasmine heart over soft patchouli musk.
Patch-test on your inner elbow first; keep off broken skin.`;

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipeText, "utf8");
