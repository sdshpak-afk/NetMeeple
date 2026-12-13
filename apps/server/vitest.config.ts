import { defaultServerConditions } from 'vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Resolves the path aliases declared in tsconfig.json, including the ones
  // added by `nest g library`. Requires Vite 8, which ships this option.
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
    include: ['**/*.spec.ts'],
    // env.ts validates DATABASE_URL on import. Tests mock PrismaService,
    // so any valid URL works and no real database is used.
    env: {
      DATABASE_URL: 'postgresql://localhost:5432/test',
    },
  },
});
