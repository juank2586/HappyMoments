export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category?: string;
  createdAt?: string;
  updatedAt?: string;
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
  category?: string;
}

export interface NavItem {
  label: string;
  path: string;
  sectionId: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}