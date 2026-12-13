type HealthResponseOk = { status: 'ok'; database: 'up' };
type HealthResponseError = { status: 'error'; database: 'down' };

export type HealthResponse = HealthResponseOk | HealthResponseError;
