// nextjs/lib/services/products.service.ts
export type Product = {
    id: string;
    name: string;
    price: number;
  };
  
  const BASE = '/api/proxy';
  
  export const ProductsService = {
    getAll: (): Promise<Product[]> =>
      fetch(`${BASE}/products`).then(r => r.json()),
  
    getOne: (id: string): Promise<Product> =>
      fetch(`${BASE}/products/${id}`).then(r => r.json()),
  
    create: (data: Omit<Product, 'id'>): Promise<Product> =>
      fetch(`${BASE}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }).then(r => r.json()),
  
    delete: (id: string): Promise<void> =>
      fetch(`${BASE}/products/${id}`, { method: 'DELETE' }).then(r => r.json()),
  };