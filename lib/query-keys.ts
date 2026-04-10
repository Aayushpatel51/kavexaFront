// nextjs/lib/query-keys.ts
export const queryKeys = {
  products: {
    all: ['products'] as const,
    list: (filters?: Record<string, string>) => ['products', 'list', filters] as const,
    detail: (id: string) => ['products', 'detail', id] as const,
  },
  users: {
    all: ['users'] as const,
    me: () => ['users', 'me'] as const,
    detail: (id: string) => ['users', 'detail', id] as const,
  },
  waitlist: {
    all: ['waitlist'] as const,
  },
  testGenerator: {
    chat: ['chat'] as const,
    home: ['home'] as const,
  },
};