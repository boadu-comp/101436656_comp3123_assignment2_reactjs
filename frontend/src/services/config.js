const configuredBackendUrl = import.meta.env.VITE_BACKEND_URL;

export const BACKEND_URL = (
  configuredBackendUrl || 'http://localhost:3000'
).replace(/\/+$/, '');

export const API_BASE_URL = `${BACKEND_URL}/api/v1`;
