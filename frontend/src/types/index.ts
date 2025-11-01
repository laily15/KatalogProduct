// src/types.ts
export interface ProductImage {
  id: number;
  product_id: number;
  url: string;
}

export interface Product {
  id?: string;
  name: string;
  category_name: string;
  image_url: string;
  price?: number;
  description?: string;
  status?: string;
  material?: string;
  size?: string;
  color?: string;
  weight?: string;
  other_info?: string;
  category_id: number; 
}
