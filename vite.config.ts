import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv, type Connect, type Plugin} from 'vite';

// Serves admin.html at /admin locally; vercel.json does the same in production.
const adminRoute = (): Plugin => {
  const rewrite: Connect.NextHandleFunction = (req, _res, next) => {
    if (/^\/admin\/?(\?|$)/.test(req.url ?? '')) req.url = '/admin.html';
    next();
  };
  return {
    name: 'admin-route',
    configureServer: (server) => void server.middlewares.use(rewrite),
    configurePreviewServer: (server) => void server.middlewares.use(rewrite),
  };
};

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    publicDir: 'invitation',
    build: { outDir: 'build', rollupOptions: { input: ['index.html', 'admin.html'].map((f) => path.resolve(__dirname, f)) } },
    plugins: [react(), tailwindcss(), adminRoute()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify; file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
