export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: 'hombre' | 'mujer' | 'niño' | string;
  image: string;
  active: boolean;
}

export interface ProductsApiResponse {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  results: Product[];
}

export type ProductPayload = Omit<Product, '_id'>;