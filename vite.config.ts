import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const rootDir = import.meta.dirname;

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ and writes a subpath-safe 404.html redirect for GitHub Pages.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
          const notFoundHtml = path.resolve(distDir, '404.html');
          if (fs.existsSync(distDir)) {
            fs.writeFileSync(
              notFoundHtml,
              `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>A Gift From Your Brother</title>
    <script>
      (function () {
        var parts = window.location.pathname.split('/').filter(Boolean);
        function tryLevel(depth) {
          if (depth > parts.length) {
            window.location.replace('/');
            return;
          }
          var prefix = depth === 0 ? './' : new Array(depth + 1).join('../');
          fetch(prefix + 'index.html', { method: 'HEAD' })
            .then(function (res) {
              if (res.ok) {
                window.location.replace(prefix);
              } else {
                tryLevel(depth + 1);
              }
            })
            .catch(function () {
              tryLevel(depth + 1);
            });
        }
        tryLevel(0);
      })();
    </script>
  </head>
  <body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#3B2246;color:#FFFAFC;font-family:system-ui,-apple-system,sans-serif;">
    <p>Redirecting...</p>
  </body>
</html>
`,
              'utf8'
            );
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    build: {
      rolldownOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/firebase') || id.includes('node_modules/@firebase')) {
              return 'vendor-firebase';
            }
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
