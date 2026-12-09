// Neon Pinball — entry program for make.fun's "Make the best pinball game".
//
// The game is game/index.html, one self-contained page (custom 120 Hz physics,
// WebAudio-synthesised sound, canvas rendering) that runs offline in a browser.
// This program hands it in: it mirrors game/ and screenshots/ into the output
// directory and builds dossier.json with the vendored make.fun library.
//
//   node main.ts                        -> writes to /output
//   MAKEFUN_OUTPUT_DIR=out node main.ts -> writes to ./out (local trial)

import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDossier,
  DossierError,
  type DossierCaps,
} from './vendor/makefun-game.ts';

const entryDir = path.dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Mirror one of the entry's folders into the output, replacing what was there.
function mirror(folderName: string): void {
  const from = path.join(entryDir, folderName);
  if (!fs.existsSync(from)) return;
  fs.cpSync(from, path.join(outputDir, folderName), { recursive: true });
}

fs.mkdirSync(outputDir, { recursive: true });
mirror('game');
mirror('screenshots');

// Preflight: fail loudly here rather than at the gate if the entry is broken —
// the game page must exist and at least one screenshot must have come across.
const gamePage = path.join(outputDir, 'game', 'index.html');
if (!fs.existsSync(gamePage)) {
  console.error('main.ts: game/index.html is missing; nothing to hand in.');
  process.exit(1);
}
const shotsDir = path.join(outputDir, 'screenshots');
const shotCount = fs.existsSync(shotsDir)
  ? fs.readdirSync(shotsDir).filter((n) => /\.(png|jpe?g)$/i.test(n)).length
  : 0;
if (shotCount === 0) {
  console.error('main.ts: screenshots/ holds no PNG or JPEG screenshot.');
  process.exit(1);
}

// The scorer's caps for this competition (see the kit's gate): generous for a
// single-page game, but a refusal here is cheaper than a refusal at grading.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  fs.writeFileSync(path.join(outputDir, 'dossier.json'), buildDossier(outputDir, caps));
  console.log(`main.ts: handed in Neon Pinball (${shotCount} screenshots) -> ${outputDir}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
