import crypto from 'crypto';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv, type Plugin} from 'vite';

function pwaServiceWorkerPlugin(): Plugin {
  return {
    name: 'psico-uba-pwa-sw',
    apply: 'build',
    generateBundle(_options, bundle) {
      const assetFiles = Object.keys(bundle)
        .filter((file) => /\.(js|css)$/i.test(file))
        .sort();

      const buildHash = crypto
        .createHash('sha256')
        .update(assetFiles.join('\n'))
        .digest('hex')
        .slice(0, 10);

      const coreUrls = [
        '/',
        '/index.html',
        '/manifest.webmanifest',
        '/icons/icon-192.png',
        '/icons/icon-512.png',
        '/icons/apple-touch-icon.png',
      ];

      const chunkUrls = assetFiles.map((file) => `/${file}`);

      const swSource = `/* Auto-generated Service Worker for Psicología UBA PWA */
const CACHE_PREFIX = 'psico-uba-';
const CACHE_NAME = '${'psico-uba-v'}${buildHash}';
const CORE_URLS = ${JSON.stringify(coreUrls, null, 2)};
const CHUNK_URLS = ${JSON.stringify(chunkUrls, null, 2)};

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(CORE_URLS);
      await Promise.allSettled(
        CHUNK_URLS.map((url) =>
          cache.add(url).catch(() => {
            /* Ignore transient chunk warm-up failures */
          })
        )
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('/index.html', copy));
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match('/index.html', { ignoreVary: true });
          return cached || Response.error();
        })
    );
    return;
  }

  if (
    url.pathname.startsWith('/assets/') ||
    url.pathname.startsWith('/icons/') ||
    url.pathname.startsWith('/autores/') ||
    url.pathname === '/manifest.webmanifest'
  ) {
    event.respondWith(
      caches.match(url.pathname, { ignoreVary: true }).then(
        (cached) =>
          cached ||
          fetch(request).then((response) => {
            if (response.ok) {
              const copy = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(url.pathname, copy));
            }
            return response;
          })
      )
    );
  }
});
`;

      this.emitFile({
        type: 'asset',
        fileName: 'sw.js',
        source: swSource,
      });
    },
  };
}

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss(), pwaServiceWorkerPlugin()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes('node_modules')) return;
            if (id.includes('/react/') || id.includes('/react-dom/') || id.includes('/scheduler/')) {
              return 'vendor-react';
            }
            if (id.includes('/framer-motion/') || id.includes('/motion-dom/') || id.includes('/motion-utils/')) {
              return 'vendor-motion';
            }
            if (id.includes('/recharts/') || id.includes('/victory-vendor/')) {
              return 'vendor-recharts';
            }
            if (id.includes('/d3-') || id.includes('/d3/')) {
              return 'vendor-d3';
            }
            if (id.includes('/lucide-react/')) {
              return 'vendor-icons';
            }
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
