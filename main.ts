import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = join(here, 'entry.png');
const dest = join(out, 'entry.png');

const stats = statSync(src);
if (stats.size > 1048576) {
  console.error(`Error: Image file size (${stats.size} bytes) exceeds the 1048576 byte limit.`);
  process.exit(1);
}

const buf = readFileSync(src);
const isPng =
  buf.length >= 8 &&
  buf[0] === 0x89 &&
  buf[1] === 0x50 &&
  buf[2] === 0x4e &&
  buf[3] === 0x47 &&
  buf[4] === 0x0d &&
  buf[5] === 0x0a &&
  buf[6] === 0x1a &&
  buf[7] === 0x0a;
const isJpeg = buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;

if (!isPng && !isJpeg) {
  console.error(`Error: Image file is neither a valid PNG nor JPEG.`);
  process.exit(1);
}

mkdirSync(out, { recursive: true });
copyFileSync(src, dest);
const destStats = statSync(dest);
console.log(`Copied entry.png (${destStats.size} bytes) to ${dest}`);
