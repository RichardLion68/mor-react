// Builds the SugarCube/Twine package of the Spy Network + Spymaster from the TypeScript in this project.
//   node tools/build-twine.mjs
// Output (twine/dist/):
//   spy-network.js          the compiled script (goes into the game's Story JavaScript)
//   spy-network.css         the stylesheet additions
//   payload.json            everything the installer carries (script, css, new passages, picture folders)
//   Spy_Network_installer.py   the installer: python3 Spy_Network_installer.py  (see twine/README_INSTALL.txt)
//   Spy_Network.twee        the new passages in Twee 3 form (for editing in Twine)
//   Spy_Network_Package.zip installer + README_INSTALL.txt + twee: the thing to give to someone else
// See docs/twine-package.md.
import { build } from 'esbuild';
import { copyFileSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const dist = join(root, 'twine', 'dist');
mkdirSync(dist, { recursive: true });

// 1. compile: the React port's api.ts is swapped for the SugarCube shim; the picture table becomes a runtime global
const swap = {
  name: 'sugarcube-shim',
  setup(b) {
    b.onResolve({ filter: /(^|\/)api$/ }, (a) => (a.importer.includes('/src/story/') ? { path: join(root, 'twine/shim/api.ts') } : null));
    b.onResolve({ filter: /spy-art\.gen$/ }, () => ({ path: 'spy-art-counts', namespace: 'virtual' }));
    b.onLoad({ filter: /.*/, namespace: 'virtual' }, () => ({
      contents: 'export const SPY_ART_COUNTS: Record<string, number> = (window as any).__SPY_ART_COUNTS ?? {};',
      loader: 'ts',
    }));
  },
};
const out = await build({
  entryPoints: [join(root, 'twine/entry.ts')],
  bundle: true,
  write: false,
  format: 'iife',
  target: 'es2019',
  plugins: [swap],
  logLevel: 'warning',
});
const js = out.outputFiles[0].text;
writeFileSync(join(dist, 'spy-network.js'), js);

// 2. css: the spy block at the end of src/data/story.css
const css = readFileSync(join(root, 'src/data/story.css'), 'utf8');
const cssAt = css.indexOf('/* Spy network pictures');
if (cssAt < 0) throw new Error('spy css block not found in story.css');
const spyCss = css.slice(cssAt);
writeFileSync(join(dist, 'spy-network.css'), spyCss);

// 3. new passages: each just draws its screen through <<spyui>>
const metaOf = (file) => {
  const m = /export const meta = \{ name: '([^']+)', tags: \[([^\]]*)\] \}/.exec(readFileSync(join(root, file), 'utf8'));
  return { name: m[1], tags: m[2].split(',').map((x) => x.trim().replace(/'/g, '')).filter(Boolean) };
};
const passages = [
  'src/story/passages/spy/SpyNetwork.ts',
  'src/story/passages/spy/SpyOp.ts',
  'src/story/passages/spy/SpyChiefTalk.ts',
  'src/story/passages/spy/SpyCargoOutcome.ts',
  'src/story/passages/spy/SpyTexts.ts',
  'src/story/passages/spy/SpyderHunt.ts',
  'src/story/passages/spy/SpyderOutcome.ts',
  'src/story/passages/npcs/Spyder.ts',
].map((f) => {
  const m = metaOf(f);
  return { ...m, text: `<<spyui "${m.name}">>` };
});

// 4. picture folders (names only; the installer creates them and counts the pictures in them)
const folders = readdirSync(join(root, 'public/Pics/Spy')).filter((f) => statSync(join(root, 'public/Pics/Spy', f)).isDirectory());
const readme = readFileSync(join(root, 'public/Pics/Spy/README.txt'), 'utf8').replace(/After adding or removing pictures run:[^\n]*\n?[^\n]*$/, 'After adding or removing pictures run the installer again (python3 Spy_Network_installer.py --art-only).\n');

const payload = { version: '1.0', js, css: spyCss, passages, folders, readme };
writeFileSync(join(dist, 'payload.json'), JSON.stringify(payload));

// 5. twee file
const twee = passages.map((p, i) => `:: ${p.name}${p.tags.length ? ' [' + p.tags.join(' ') + ']' : ''}\n${p.text}\n`).join('\n');
writeFileSync(join(dist, 'Spy_Network.twee'), twee);

// 6. installer: template + payload
const tmpl = readFileSync(join(root, 'twine/installer/installer_template.py'), 'utf8');
const b64 = Buffer.from(JSON.stringify(payload)).toString('base64').replace(/(.{100})/g, '$1\n');
writeFileSync(join(dist, 'Spy_Network_installer.py'), tmpl.replace('__PAYLOAD_B64__', b64));
// 7. the package to hand out: installer + instructions + twee
copyFileSync(join(root, 'twine/README_INSTALL.txt'), join(dist, 'README_INSTALL.txt'));
try {
  execFileSync('rm', ['-f', 'Spy_Network_Package.zip'], { cwd: dist });
  execFileSync('zip', ['-q', 'Spy_Network_Package.zip', 'Spy_Network_installer.py', 'README_INSTALL.txt', 'Spy_Network.twee'], { cwd: dist });
} catch {
  console.log('(zip command not found: hand out Spy_Network_installer.py and README_INSTALL.txt instead)');
}
console.log(`built: script ${(js.length / 1024).toFixed(0)} KB, css ${spyCss.length} bytes, ${passages.length} passages, ${folders.length} picture folders`);
