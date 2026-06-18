import type { CreateProductInput, Product } from '../types/product';

const API_URL = '/api';

class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public details?: string[]
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new ApiError(
      body.error || 'Request failed',
      response.status,
      body.details
    );
  }
  return response.json();
}

export async function fetchProducts(): Promise<Product[]> {
  const url = `${API_URL}/products`;
  console.log('Fetching products from:', url);
  const response = await fetch(url);
  console.log('Response status:', response.status, 'Response ok:', response.ok);
  const data = await handleResponse<Product[]>(response);
  console.log('Products response:', data);
  return data;
}

export async function searchProducts(query: string): Promise<Product[]> {
  const params = new URLSearchParams({ q: query });
  const url = `${API_URL}/products/search?${params}`;
  console.log('Searching products from:', url);
  const response = await fetch(url);
  return handleResponse<Product[]>(response);
}

export async function createProduct(data: CreateProductInput): Promise<Product> {
  const url = `${API_URL}/products`;
  console.log('Creating product at:', url);
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return handleResponse<Product>(response);
}

export async function updateProductStock(id: number, stock: number): Promise<Product> {
  const url = `${API_URL}/products/${id}`;
  console.log('Updating product stock at:', url);
  const response = await fetch(url, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ stock }),
  });
  return handleResponse<Product>(response);
}

export async function deleteProduct(id: number): Promise<void> {
  const url = `${API_URL}/products/${id}`;
  console.log('Deleting product at:', url);
  const response = await fetch(url, {
    method: 'DELETE',
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new ApiError(body.error || 'Request failed', response.status);
  }
}

export { ApiError };