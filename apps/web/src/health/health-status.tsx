import { useHealth } from './use-health.ts';
import type { HealthState } from './use-health.ts';

function healthMessage(state: HealthState): string {
  switch (state.status) {
    case 'loading':
      return 'Checking server status…';
    case 'ready':
      if (state.health.database === 'up') {
        return 'Ready, database is connected';
      } else {
        return 'Server is running, but the database is down';
      }
    // case 'unreachable':
    //   return 'Server is unreachable';
  }
}
export function HealthStatus() {
  const state = useHealth();

  return <p role="status">{healthMessage(state)}</p>;
}
