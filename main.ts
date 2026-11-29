// The program the grader runs: it copies the day's image from the repository to /output/entry.png. The image is the
// entry; this program only hands it over. MAKEFUN_OUTPUT_DIR stands in for /output outside a container.
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
copyFileSync(join(here, 'entry.png'), join(out, 'entry.png'));
