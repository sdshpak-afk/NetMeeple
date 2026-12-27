import type { HealthResponse } from '@netmeeple/shared';
import { useEffect, useState } from 'react';
import { fetchHealth } from './fetch-health.ts';

export type HealthState =
  | { status: 'loading' }
  | { status: 'unreachable' }
  | { status: 'ready'; health: HealthResponse };

export function useHealth(): HealthState {
  const [state, setState] = useState<HealthState>({ status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const health: HealthResponse = await fetchHealth(controller.signal);

        setState({ status: 'ready', health });
      } catch {
        if (controller.signal.aborted) {
          return;
        }

        setState({ status: 'unreachable' });
      }
    }

    void load();

    return () => {
      controller.abort();
    };
  }, []);

  return state;
}
