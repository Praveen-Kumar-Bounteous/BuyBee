import apiClient from '../../api/apiClient.js';
import type { Product } from '../../types/product.types.js';

export const productApiService = {
  getAll: async (): Promise<Product[]> => {
    const { data } = await apiClient.get('/products');
    return data.success ? data.data : data;
  },
  
  getById: async (id: string): Promise<Product> => {
    const { data } = await apiClient.get(`/products/${id}`);
    return data.success ? data.data : data;
  }
};