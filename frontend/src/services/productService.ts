import type { ProductsResponse, Product } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const productService = {
  async getProducts(
    page: number = 1,
    limit: number = 10,
    category?: string
  ): Promise<ProductsResponse> {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });

    if (category) {
      params.append('category', category);
    }

    const response = await fetch(`${API_URL}/api/products?${params.toString()}`);

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Error fetching products' }));
      throw new Error(error.error || 'Error fetching products');
    }

    return response.json();
  },

  async getProductById(id: string): Promise<Product> {
    const response = await fetch(`${API_URL}/api/products/${id}`);

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Product not found' }));
      throw new Error(error.error || 'Product not found');
    }

    return response.json();
  },

  async getCategories(): Promise<string[]> {
    const response = await fetch(`${API_URL}/api/categories`);

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Error fetching categories' }));
      throw new Error(error.error || 'Error fetching categories');
    }

    return response.json();
  },
};