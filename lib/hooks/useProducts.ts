// nextjs/lib/hooks/useProducts.ts
'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@/lib/query-keys';
import { ProductsService, Product } from '@/lib/services/products.service';
import { toast } from 'sonner'; // or any toast library

// Fetch all products
export function useProducts() {
  return useQuery({
    queryKey: queryKeys.products.list(),
    queryFn: ProductsService.getAll,
  });
}

// Fetch a single product
export function useProduct(id: string) {
  return useQuery({
    queryKey: queryKeys.products.detail(id),
    queryFn: () => ProductsService.getOne(id),
    enabled: !!id, // only runs if id exists
  });
}

// Create a product
export function useCreateProduct() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ProductsService.create,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.products.all });
      toast.success('Product created!');
    },
    onError: (err: Error) => {
      toast.error(err.message);
    },
  });
}

// Delete a product with optimistic update
export function useDeleteProduct() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ProductsService.delete,

    onMutate: async (id: string) => {
      await qc.cancelQueries({ queryKey: queryKeys.products.list() });

      const previous = qc.getQueryData<Product[]>(queryKeys.products.list());

      // Optimistically remove from cache immediately
      qc.setQueryData<Product[]>(queryKeys.products.list(), (old = []) =>
        old.filter(p => p.id !== id)
      );

      return { previous };
    },

    onError: (_err, _id, context) => {
      // Roll back on failure
      qc.setQueryData(queryKeys.products.list(), context?.previous);
      toast.error('Failed to delete product');
    },

    onSettled: () => {
      qc.invalidateQueries({ queryKey: queryKeys.products.all });
    },
  });
}