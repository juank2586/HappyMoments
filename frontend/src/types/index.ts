export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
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