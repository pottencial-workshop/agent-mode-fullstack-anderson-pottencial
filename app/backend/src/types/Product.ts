export interface Product {
  id: number;
  name: string;
  price: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  count?: number;
  searchTerm?: string;
  data?: T;
}
