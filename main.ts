import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// thinking: hello, field desk — pin everything to this script's own directory.
const ownDir = fileURLToPath(new URL('.', import.meta.url));

// thinking: batch size one — one review, committed in a single write.
const review = 'Earth: 8/10, but the locals insist on breathing loudly during every meeting. Would visit again, maybe.';

// thinking: orders issued — the harness supplies the destination via the environment.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

writeFileSync(join(outDir, 'entry.txt'), review, 'utf8');

// thinking: slot filled — emit the byte count exactly once; append no newline.
console.log(Buffer.byteLength(review, 'utf8'));
