import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/DSA-Animation-/',
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': 'http://127.0.0.1:4000',
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          motion: ['framer-motion'],
          icons: ['lucide-react', 'canvas-confetti'],
          a2z: [
            './src/data/a2zPart1.js',
            './src/data/a2zPart2.js',
            './src/data/a2zPart3.js',
          ],
          problems: [
            './src/data/problems.js',
            './src/data/advancedProblems.js',
          ],
        },
      },
    },
  },
});
