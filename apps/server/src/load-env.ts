import { loadEnvFile } from 'node:process';
import { resolve } from 'node:path';
import { z } from 'zod';

function loadRootEnv() {
  // pnpm runs package scripts from the package directory (apps/server),
  // so the repo root .env is two levels up.
  const envPath = resolve(process.cwd(), '../../.env');
  try {
    loadEnvFile(envPath);
  } catch (err) {
    if (err instanceof Error && 'code' in err && err.code === 'ENOENT') {
      return;
    }
    throw err;
  }
}
loadRootEnv();

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(3000),
  DATABASE_URL: z.url(),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('Invalid environment variables', z.formatError(parsed.error));
  process.exit(1);
}

export const env = parsed.data;
