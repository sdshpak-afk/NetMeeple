import { loadEnvFile } from 'node:process';
import { resolve } from 'node:path';

export function loadRootEnv() {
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
