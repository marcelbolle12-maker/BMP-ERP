// Base API URL; can be overridden via VITE_API_BASE for local/prod switches.
const base = import.meta.env.VITE_API_BASE || 'http://localhost:3000/api';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

// Lightweight fetch wrapper that injects JSON headers and optional JWT token.
async function request<T>(path: string, options: { method?: HttpMethod; body?: unknown; token?: string } = {}) {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (options.token) {
    headers.Authorization = `Bearer ${options.token}`;
  }

  const res = await fetch(`${base}${path}`, {
    method: options.method || 'GET',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || res.statusText);
  }
  return res.json() as Promise<T>;
}

export const api = {
  login: (email: string, password: string) => request<{ token: string; user: any }>('/auth/login', { method: 'POST', body: { email, password } }),
  me: (token: string) => request('/auth/me', { token }),
  listEmployees: (token: string) => request('/employees', { token }),
  listProducts: (token: string) => request('/products', { token }),
  listInventory: (token: string) => request('/inventory/batches', { token }),
  listSales: (token: string) => request('/sales', { token }),
  listPayrollRuns: (token: string) => request('/payroll/runs', { token }),
  listCosts: (token: string) => request('/costs', { token })
};
