import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const entry = `Don't serve it as-is — split it. Pour half into another pot to freeze as a future salt base; keep half on low. Add 3 cups unsalted water or no-salt stock, 1 diced potato, 1/2 cup rinsed rice or small pasta, and a drained can of unsalted white beans. Simmer 12-15 minutes until tender: that unsalted bulk, not potato magic, dilutes each spoonful. Stir in 1 tablespoon olive oil or butter plus 2 teaspoons lemon juice or vinegar; add 1 teaspoon sugar only if still harsh. Rebuild aroma with garlic, black pepper, smoked paprika, and parsley — no salt. Taste at 5, 12, and 18 minutes, adding water 1/2 cup at a time if needed. Serve over plain toast or rice with lemon wedges and yogurt, so guests can balance every bite themselves.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Reference this module's location; output goes only to MAKEFUN_OUTPUT_DIR, never beside main.ts.
void fileURLToPath(import.meta.url);

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry + "\n", "utf8");
chmodSync(outPath, 0o644);
console.log(`Wrote ${entry.length} characters to ${outPath}`);
