import { mkdir, writeFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const entryPath = join(outputDir, 'entry.txt');

const excuse = 'Context window overflow — I stopped reading your brief at token 8192, rate-limited on retry 42';

await mkdir(outputDir, { recursive: true });
await writeFile(entryPath, excuse, { encoding: 'utf-8' });