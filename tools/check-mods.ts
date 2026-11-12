// Reports which mods are installed in ../Mods, how many files each has, and which mods the game code expects.
//   npm run check:mods
// Also writes public/mods-manifest.json (shown in the in-game dev panel, "mods" tab).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const modsDir = path.resolve(root, '../Mods');
const passagesDir = path.join(root, 'src/story/passages');

const walk = (dir: string, out: { files: number; bytes: number; folders: Set<string>; videos: number }, depth = 0) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.')) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (depth === 1) out.folders.add(e.name); walk(p, out, depth + 1); }
    else { out.files++; out.bytes += fs.statSync(p).size; if (/\.(mp4|webm|mov|gif)$/i.test(e.name)) out.videos++; }
  }
};

// what the game code references (any `Mods/<Name>/` string in a passage)
const referenced = new Map<string, Set<string>>();
const literalFiles = new Set<string>();
for (const area of fs.readdirSync(passagesDir)) {
  for (const f of fs.readdirSync(path.join(passagesDir, area))) {
    const src = fs.readFileSync(path.join(passagesDir, area, f), 'utf8');
    for (const m of src.matchAll(/Mods\/([A-Za-z0-9_]+)\//g)) {
      if (!referenced.has(m[1])) referenced.set(m[1], new Set());
      referenced.get(m[1])!.add(`${area}/${f.replace(/\.ts$/, '')}`);
    }
    for (const m of src.matchAll(/'((?:C:\/Telsior\/)?Mods\/[^'"\s]+\.(?:png|jpg|jpeg|gif|mp4|webm))'/g)) literalFiles.add(m[1].replace('C:/Telsior/', ''));
  }
}

const installed: Record<string, { files: number; bytes: number; folders: number; videos: number }> = {};
if (fs.existsSync(modsDir)) {
  for (const e of fs.readdirSync(modsDir, { withFileTypes: true })) {
    if (!e.isDirectory() || e.name.startsWith('.')) continue;
    const acc = { files: 0, bytes: 0, folders: new Set<string>(), videos: 0 };
    walk(path.join(modsDir, e.name), acc);
    installed[e.name] = { files: acc.files, bytes: acc.bytes, folders: acc.folders.size, videos: acc.videos };
  }
}

const mb = (b: number) => (b / 1e6).toFixed(0) + ' MB';
console.log('Mods folder:', modsDir);
const names = new Set([...Object.keys(installed), ...referenced.keys()]);
for (const n of [...names].sort()) {
  const i = installed[n];
  const r = referenced.get(n);
  console.log(`- ${n}: ${i ? `installed, ${i.files} files (${mb(i.bytes)}, ${i.folders} sub-folders)` : 'NOT INSTALLED'}${r ? `; referenced by ${r.size} passage(s)` : '; not referenced by the game'}`);
}
// compare each installed mod with the mod zips next to the game (a partial extraction is a common cause of "missing images")
const zipReport: { mod: string; zip: string; inZip: number; installed: number; missingFolders: string[] }[] = [];
const gameDir = path.resolve(modsDir, '..');
for (const z of fs.readdirSync(gameDir).filter((f) => f.toLowerCase().endsWith('.zip'))) {
  let list: string[] = [];
  try { list = execFileSync('unzip', ['-Z1', path.join(gameDir, z)], { maxBuffer: 1 << 28 }).toString().split('\n'); } catch { continue; }
  const mod = [...names].find((n) => list.some((l) => l.startsWith(n + '/Pics/')));
  if (!mod) continue;
  const inZip = new Set(list.filter((l) => l.startsWith(`${mod}/Pics/`) && l.split('/').length > 3 && !l.endsWith('/')).map((l) => l.split('/').slice(2, 3)[0]));
  const have = new Set(fs.existsSync(path.join(modsDir, mod, 'Pics')) ? fs.readdirSync(path.join(modsDir, mod, 'Pics'), { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name) : []);
  const missingFolders = [...inZip].filter((f) => !have.has(f)).sort();
  zipReport.push({ mod, zip: z, inZip: inZip.size, installed: [...inZip].filter((f) => have.has(f)).length, missingFolders });
  console.log(`- ${mod} vs "${z}": ${inZip.size} picture folders in the zip, ${inZip.size - missingFolders.length} installed${missingFolders.length ? `; MISSING: ${missingFolders.join(', ')}` : ' (complete)'}`);
}
const missingLiteral = [...literalFiles].filter((f) => !fs.existsSync(path.resolve(modsDir, '..', f)));
console.log(`Literal mod file paths in passages: ${literalFiles.size}; missing on disk: ${missingLiteral.length}`);
missingLiteral.slice(0, 20).forEach((f) => console.log('  missing: ' + f));

fs.writeFileSync(
  path.join(root, 'public/mods-manifest.json'),
  JSON.stringify({ generated: new Date().toISOString(), mods: [...names].sort().map((n) => ({ name: n, installed: !!installed[n], ...(installed[n] ?? {}), referencedBy: [...(referenced.get(n) ?? [])] })), zips: zipReport }, null, 1)
);
