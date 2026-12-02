import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One complete classic banana cake: one pound each of flour, butter, sugar,
// eggs and very ripe bananas, every amount in pounds and grams.
const recipe = `ONE-POUND BANANA CAKE
Cream 1 lb (454 g) soft butter with 1 lb (454 g) sugar until pale and fluffy, 4 minutes. Beat in 9 room-temperature eggs (1 lb / 454 g), one at a time. Mash 1 lb (454 g) very ripe bananas and 1 tsp vanilla; fold in. Fold in 1 lb (454 g) flour sifted with 2 tsp baking powder and 1 tsp baking soda, until just combined.
Pour into a greased, lined 9-inch round tin. Bake at 180°C (350°F) for 55-60 minutes, until deep golden and a skewer comes out clean. Cool 10 minutes in the tin, then on a rack.
Tender buttery crumb, caramelised-banana aroma, every bite ripe banana, not just sugar.
VARIATIONS: Chocolate swirl - marble in 100 g melted dark chocolate. Spiced crumble - top with 50 g brown sugar, 30 g pecans, 1 tsp cinnamon.
TIPS: Moist crumb - black-skinned bananas; their sugars keep it damp for days. Even rise - weigh everything, cream well, don't open the oven before 45 min. Banana flavour - mash, never slice, the bananas; a pinch of salt lets banana lead, not sugar.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
