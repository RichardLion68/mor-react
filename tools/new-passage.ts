// Create a new passage file from a template:   npm run new:passage -- "Wizard Tower" --tags gray,room
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const args = process.argv.slice(2);
const name = args.find((a) => !a.startsWith('--') && args[args.indexOf(a) - 1] !== '--tags' && args[args.indexOf(a) - 1] !== '--area');
const tagsArg = args[args.indexOf('--tags') + 1];
const area = args.includes('--area') ? args[args.indexOf('--area') + 1] : '';
const baseDir = path.join(root, 'src/story/passages');
const areas = fs.readdirSync(baseDir).filter((d) => fs.statSync(path.join(baseDir, d)).isDirectory()).sort();
if (!name || !area) {
  console.error('usage: npm run new:passage -- "Passage Name" --area <folder> [--tags gray,room]');
  console.error(`folders: ${areas.join(', ')}  (a new folder name is created on the fly)`);
  process.exit(1);
}
const tags = args.includes('--tags') && tagsArg ? tagsArg.split(',').map((t) => t.trim()).filter(Boolean) : [];
const file = name.replace(/[^A-Za-z0-9_]+/g, '_').replace(/^_+|_+$/g, '') || 'passage';
const dir = path.join(baseDir, area.replace(/[^A-Za-z0-9_-]+/g, '_'));
fs.mkdirSync(dir, { recursive: true });
const target = path.join(dir, `${file}.ts`);
if (fs.existsSync(target)) { console.error(`${target} already exists`); process.exit(1); }
for (const a of areas) {
  for (const f of fs.readdirSync(path.join(baseDir, a))) {
    if (fs.readFileSync(path.join(baseDir, a, f), 'utf8').includes(`name: '${name}'`)) { console.error(`a passage named "${name}" already exists (${a}/${f})`); process.exit(1); }
  }
}
const ident = 'p_' + file.replace(/[^\w]/g, '_');
fs.writeFileSync(target, `// New passage "${name}". See docs/authoring.md for the full cheat sheet.
import { action, el, html, include, link, s, show, t, text } from '../../api';

export const meta = { name: '${name}', tags: ${JSON.stringify(tags).replace(/"/g, "'")} };

export default function ${ident}() {
  el('div', { class: 'story' }, () => {
    html('<h3>${name}</h3>');
    text('Describe the scene here. ');

    // Show a variable:           show(s.cash)
    // Change state:               s.cash -= 5;
    // Branch:                     if (s.cash >= 5) { ... } else { ... }
    // Link to another passage:    link('Back home', 'Home');
    // Link that changes state:    link('Buy bread', '${name}', () => { s.cash -= 5; s.bread = (s.bread ?? 0) + 1; });
    // Button that runs code:      action('Rest', () => { s.hp = s.maxhp; });
    // Reuse another passage:      include('SomeOtherPassage');

    link('Back home', 'Home');
  });
}
`);
console.log(`created src/story/passages/${path.basename(dir)}/${file}.ts - it is picked up automatically; open it in the game with the dev panel (\`) -> passages, or link('...', '${name}') from any passage.`);
