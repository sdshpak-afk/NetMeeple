import { loadRootEnv } from './src/load-root-env.js';
import { defineConfig } from 'prisma/config';

loadRootEnv();
export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: process.env['DATABASE_URL'],
  },
});
