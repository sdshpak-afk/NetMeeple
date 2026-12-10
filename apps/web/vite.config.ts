import react from '@vitejs/plugin-react';
import { defineConfig, defaultClientConditions } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    conditions: ['@netmeeple/source', ...defaultClientConditions],
  },
});
