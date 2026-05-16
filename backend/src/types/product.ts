export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ProductsResponse {
  currentPage: number;
  sizePage: number;
  totalItem: number;
  data: Product[];
}

export interface PaginationParams {
  page: number;
  limit: number;
}