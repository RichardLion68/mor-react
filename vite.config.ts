import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/** The dev server would answer a missing picture/sound with index.html (HTTP 200). Return a real 404 instead so missing mod files are visible. */
const strictAssets = (): Plugin => ({
  name: 'strict-assets',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const url = (req.url ?? '').split('?')[0];
      if (/^\/(Pics|Sounds|Fonts|Mods)\//.test(url) && !fs.existsSync(path.join(process.cwd(), 'public', decodeURIComponent(url)))) {
        res.statusCode = 404;
        res.end('not found');
        return;
      }
      next();
    });
  },
});

export default defineConfig({
  plugins: [react(), strictAssets()],
  server: { port: 5173, fs: { allow: ['..'] } },
});
