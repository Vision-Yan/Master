import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => ({
  base: './',
  server: {
    host: '127.0.0.1',
    port: 3000,
    open: true,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8787',
        changeOrigin: true,
        xfwd: true
      },
      '/admin': {
        target: 'http://127.0.0.1:8787',
        changeOrigin: true,
        xfwd: true
      },
      '/ws': {
        target: 'ws://127.0.0.1:8787',
        changeOrigin: true,
        ws: true,
        xfwd: true
      }
    }
  },
  build: {
    target: 'esnext',
    outDir: mode === 'pages' ? 'dist-pages' : 'dist',
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          gsap: ['gsap']
        }
      }
    }
  }
}));
