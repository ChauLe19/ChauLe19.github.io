import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
  },
  base: '/',
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'markdown': ['react-markdown', 'remark-gfm', 'remark-math', 'remark-sub-super', 'rehype-katex', 'react-katex'],
          'particles': ['react-particles', 'tsparticles-preset-stars'],
        },
      },
    },
  },
});
