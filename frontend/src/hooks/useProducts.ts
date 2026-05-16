import { useState, useCallback, useRef, useEffect } from 'react';
import type { Product, ProductsResponse } from '../types';
import { productService } from '../services/productService';

interface UseProductsOptions {
  initialCategory?: string;
  pageSize?: number;
}

interface UseProductsReturn {
  products: Product[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  loadMore: () => Promise<void>;
  refresh: () => Promise<void>;
  setCategory: (category: string | null) => void;
  currentCategory: string | null;
}

export const useProducts = (options: UseProductsOptions = {}): UseProductsReturn => {
  const { initialCategory, pageSize = 10 } = options;
  
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [category, setCategoryState] = useState<string | null>(initialCategory || null);

  const loadingRef = useRef(false);
  const categoryRef = useRef(category);

  useEffect(() => {
    categoryRef.current = category;
  }, [category]);

  const fetchProducts = useCallback(async (page: number, append: boolean = false) => {
    if (loadingRef.current) return;
    
    loadingRef.current = true;
    setLoading(true);
    setError(null);

    try {
      const response: ProductsResponse = await productService.getProducts(
        page,
        pageSize,
        categoryRef.current || undefined
      );

      if (append) {
        setProducts(prev => [...prev, ...response.data]);
      } else {
        setProducts(response.data);
      }

      setCurrentPage(response.currentPage);
      setTotalItems(response.totalItem);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error loading products');
    } finally {
      setLoading(false);
      loadingRef.current = false;
    }
  }, [pageSize]);

  const loadMore = useCallback(async () => {
    const totalLoaded = products.length;
    const threshold = pageSize * 2;
    
    if (totalLoaded >= totalItems) return;
    if (totalLoaded >= threshold) {
      await fetchProducts(currentPage + 1, true);
    }
  }, [products.length, totalItems, currentPage, pageSize, fetchProducts]);

  const refresh = useCallback(async () => {
    setProducts([]);
    setCurrentPage(1);
    setTotalItems(0);
    await fetchProducts(1, false);
  }, [fetchProducts]);

  const setCategory = useCallback((newCategory: string | null) => {
    setCategoryState(newCategory);
    setProducts([]);
    setCurrentPage(1);
    setTotalItems(0);
    fetchProducts(1, false);
  }, [fetchProducts]);

  const hasMore = products.length < totalItems;

  return {
    products,
    loading,
    error,
    hasMore,
    loadMore,
    refresh,
    setCategory,
    currentCategory: category,
  };
};