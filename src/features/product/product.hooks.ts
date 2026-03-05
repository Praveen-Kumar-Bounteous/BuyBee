import { useQuery } from '@tanstack/react-query';
import { productApiService } from './product.apiService.js';

export const useProducts = () => {
  return useQuery({
    queryKey: ['products'], // Unique key for caching
    queryFn: productApiService.getAll,
  });
};

export const useProductDetails = (id: string) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => productApiService.getById(id),
    enabled: !!id, // Only run if ID exists
  });
};