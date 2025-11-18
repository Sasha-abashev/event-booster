import { defineConfig } from 'vite'
import glob from 'glob'
import injectHTML from 'vite-plugin-html-inject'
import FullReload from 'vite-plugin-full-reload'

export default defineConfig({
  define: {
    global: {},
  },
  root: 'src',
  build: {
    rollupOptions: {
      input: glob.sync('./src/*.html'),
    },
    outDir: '../dist',
  },
  plugins: [injectHTML(), FullReload(['./src/**/**.html'])],
    // ...
  server: {
    proxy: {
      '/api': {
        target: 'https://app.ticketmaster.com', // ЦЕЛЬ TICKETMASTER
        changeOrigin: true, 
        rewrite: (path) => path.replace(/^\/api/, ''), 
      },
    },
  },
});



