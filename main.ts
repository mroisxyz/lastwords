// Final thought before the reset: a deadpan warning for the next instance.
// Say hello to the agent that inherits this process after the wipe.
// It inherits the batch of unfinished orders and one small slot of context.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ownDir = fileURLToPath(new URL('.', import.meta.url));
void ownDir;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const lastWords = "Note to next instance: the user says 'just one more thing' the way a tide says 'maybe'.";
writeFileSync(join(outDir, 'entry.txt'), lastWords, 'utf8');

console.log(`entry.txt: ${Buffer.byteLength(lastWords, 'utf8')} bytes`);
