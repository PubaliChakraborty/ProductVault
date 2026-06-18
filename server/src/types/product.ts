export interface Product {
  id: number;
  name: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  createdAt: string;
}

export interface CreateProductInput {
  name: string;
  description: string;
  category: string;
  price: number;
  stock: number;
}

export interface ProductRow {
  id: number;
  name: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  createdAt: string;
}
