import react from '@vitejs/plugin-react';
import { defineConfig, defaultClientConditions } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  server: {
    port: 5174,
    strictPort: true,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
  plugins: [react()],
  resolve: {
    conditions: ['@netmeeple/source', ...defaultClientConditions],
  },
});
