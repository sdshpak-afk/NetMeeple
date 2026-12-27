import { healthResponseSchema } from '@netmeeple/shared';
import type { HealthResponse } from '@netmeeple/shared';

export async function fetchHealth(
  signal: AbortSignal,
): Promise<HealthResponse> {
  const response = await fetch('/api/health', { signal });
  const body: unknown = await response.json();
  return healthResponseSchema.parse(body);
}
