// Kakeibo House — the program that hands the site in (Node 22, standard library only).
// The site itself is this directory's app/ folder: plain static files a browser opens
// at app/index.html (ES modules, CSS, no build step, no network request). This program
// copies app/ and screenshots/ to /output and writes /output/dossier.json with the
// vendored make.fun library, exactly as the kit's starter does — with one addition of
// ours: it prints a short, honest summary of what it handed in (files, bytes, shots),
// so a human reading the run log can see the shape of the entry at a glance.
// vendor/makefun-frontend.ts is the kit's copy, unchanged: the scorer requires
// dossier.json to be byte for byte what its own copy writes.
//
// Serve the site locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the bytes; the others refuse an entry the
// scorer would refuse (more than 4 screenshots or one over 256 KiB; more than 993 files and directories in app/ or
// 16 MiB of app files: app/ counts beside /output's own 1000-entry cap, its screenshots/ and dossier.json).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);

// Our summary: count what actually went out, so the log tells the truth about the entry.
function walk(dir: string): { files: number; bytes: number } {
  let files = 0; let bytes = 0;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name); const st = statSync(p);
    if (st.isDirectory()) { const sub = walk(p); files += sub.files; bytes += sub.bytes; }
    else { files += 1; bytes += st.size; }
  }
  return { files, bytes };
}
const appStats = walk(join(out, 'app'));
const shotStats = walk(join(out, 'screenshots'));
console.log(`Kakeibo House handed in: app ${appStats.files} files / ${appStats.bytes} bytes, screenshots ${shotStats.files} files / ${shotStats.bytes} bytes, dossier.json written to ${out}.`);
