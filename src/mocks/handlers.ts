import { http, HttpResponse } from 'msw';
import { agents, summary } from './data';
import type { Role } from '@/types';

// Derive a role from the email prefix so you can explore RBAC without a real auth server.
function roleFromEmail(email: string): Role {
  if (email.startsWith('admin')) return 'Admin';
  if (email.startsWith('manager')) return 'Manager';
  return 'Agent';
}

export const handlers = [
  http.post('/api/auth/login', async ({ request }) => {
    const body = (await request.json()) as { email: string };
    const role = roleFromEmail(body.email);
    return HttpResponse.json({
      token: 'mock-jwt-token',
      user: { name: body.email.split('@')[0], email: body.email, role },
    });
  }),

  http.get('/api/dashboard/summary', () => HttpResponse.json(summary)),

  http.get('/api/agents', () => HttpResponse.json(agents)),
];
