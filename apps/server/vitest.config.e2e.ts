import { defaultServerConditions } from 'vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  // Tests run in Node, so resolve @netmeeple/shared from its TypeScript source
  // (custom export condition) instead of the compiled dist/ folder.
  ssr: {
    resolve: {
      conditions: ['@netmeeple/source', ...defaultServerConditions],
    },
  },
  test: {
    globals: true,
    root: './',
    include: ['**/*.e2e-spec.ts'],
    env: {
      DATABASE_URL: 'postgresql://localhost:5432/test',
    },
  },
});
