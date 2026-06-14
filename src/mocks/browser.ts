import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

// Service-worker-based request interception (runs in the browser).
export const worker = setupWorker(...handlers);
