// nextjs/lib/api-client.ts
// import { cookies } from 'next/headers';

// const API_URL = process.env.API_URL || 'http://localhost:3001';
const API_URL = '/api/proxy';

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  cache?: RequestCache;
  responseType?: 'json' | 'blob';
};

export async function apiClient<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { method = 'GET', body, cache = 'no-store', responseType = 'json' } = options;

  // const cookieStore = cookies();
  // const token = cookieStore.get('access_token')?.value;

  const res = await fetch(`${API_URL}${endpoint}`, {
    method,
    // headers: {
    //   'Content-Type': 'application/json',
    //   ...(token && { Authorization: `Bearer ${token}` }),
    // },
    headers: {
      ...(responseType !== 'blob' && { 'Content-Type': 'application/json' }),
    },
    credentials: 'include',
    ...(body && { body: JSON.stringify(body) }),
    cache,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: 'Unknown error' }));
    throw new Error(error.message || `HTTP ${res.status}`);
  }

  return (responseType === 'blob' ? res.blob() : res.json()) as Promise<T>;
}

export async function apiClientById<T>(
  endpoint: string,
  id: string | number,
  options: RequestOptions = {}
): Promise<T> {
  return apiClient<T>(`${endpoint}/${id}`, options);
}