// Compiled passages register themselves here (see index.ts). Name -> render function, plus each passage's metadata.
export const registry = new Map<string, () => void>();
export const metas = new Map<string, { name: string; tags: string[] }>();
