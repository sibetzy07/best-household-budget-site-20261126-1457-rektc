// main.ts — hand-in program for the Hartley Home Budget entry.
// Node 22, standard library only. It takes the site in app/ and the
// renders in screenshots/ from beside this file, copies both into the
// output directory, and writes dossier.json there with the vendored
// make.fun library (vendor/makefun-frontend.ts, left untouched).
//
// The grader runs this twice and requires identical bytes both times:
// the copy is a plain recursive copy and buildDossier is deterministic,
// so the two runs agree. Outside the grader, MAKEFUN_OUTPUT_DIR stands
// in for /output:
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const appSource = join(repoRoot, 'app');
const shotsSource = join(repoRoot, 'screenshots');

mkdirSync(outputDir, { recursive: true });
cpSync(appSource, join(outputDir, 'app'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(shotsSource)) {
  cpSync(shotsSource, join(outputDir, 'screenshots'), { recursive: true });
}

const dossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, dossierCaps));
