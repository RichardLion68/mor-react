// Every file under ./passages/<area>/ is a passage: its `meta.name` is the passage name and its default export renders it.
// To add a passage, create a file there (see docs/authoring.md or run `npm run new:passage -- MyPassage`);
// no registration step is needed. Edits hot-reload while `npm run dev` is running.
import { registry, metas } from './registry';

type PassageModule = { default: () => void; meta: { name: string; tags: string[] } };
const modules = import.meta.glob<PassageModule>('./passages/**/*.ts', { eager: true });

for (const m of Object.values(modules)) {
  registry.set(m.meta.name, m.default);
  metas.set(m.meta.name, m.meta);
}

if (import.meta.hot) {
  // Re-register and ask the engine to redraw the current passage (game state is kept).
  import.meta.hot.accept(() => window.dispatchEvent(new Event('story-updated')));
}
