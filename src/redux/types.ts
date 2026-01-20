export interface ProductItem {
  id: number;
  title: string;
  price: number;
  description?: string;
  category: string;
  image: string;
  rating?: { rate: number; count: number; };
  quantity?: number;
}

export interface CartState {
  item: ProductItem[];
  value: number; // Added to match slice.ts logic
}

export interface ProductsState {
  items: ProductItem[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}