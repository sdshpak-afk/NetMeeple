import { loadRootEnv } from './load-root-env.js';
import { z } from 'zod';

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
