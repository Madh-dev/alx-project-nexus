// --- TYPE DEFINITIONS ---
export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export type SortType = 'none' | 'price-asc' | 'price-desc';

export interface Filters {
  category: string;
  sort: SortType;
}