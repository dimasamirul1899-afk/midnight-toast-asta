import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry =
  'Midnight Hot-Honey Peanut Toast — Toast 1 thick slice of white bread in a toaster or dry pan until deeply golden and crisp at the edges. While it is still hot, spread 2 tbsp creamy peanut butter edge to edge so it melts into the crumb. Drizzle 1 tbsp honey in slow ribbons, scatter a pinch of chilli flakes, and finish with a pinch of flaky salt. Eat it standing at the counter, at once, while the peanut butter is glossy, the honey warm, and the chilli humming at the back of your throat: sweet, salty, creamy, just hot enough to wake you up.';

const chars = [...entry].length;
if (chars < 1 || chars > 600 || !entry.trim() || /[\r\n]/u.test(entry)) {
  throw new Error(`Entry must be one nonblank line of 1 to 600 characters (got ${chars}).`);
}

const outputDir = process.env.OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
