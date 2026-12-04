// make.fun news-image-20261204 entry: copy the baked front page into /output.
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
const source = new URL('./entry.png', import.meta.url);
const bytes = statSync(source).size;
if (bytes > 1048576) throw new Error(`entry.png is ${bytes} bytes, over the 1 MiB cap`);
copyFileSync(source, join(outputDir, 'entry.png'));
console.log(`entry.png: ${bytes} bytes copied`);
