import { APP_NAME } from '@netmeeple/shared';
import { HealthStatus } from './health/health-status.tsx';

function App() {
  return (
    <main>
      <h1>{APP_NAME}</h1>
      <HealthStatus />
    </main>
  );
}

export default App;
