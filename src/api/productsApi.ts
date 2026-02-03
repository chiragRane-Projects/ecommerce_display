import { Product } from '../types/product';

const BASE_URL = 'https://fakestoreapi.com';

export const fetchProducts = async (limit: number = 20, offset: number = 0): Promise<Product[]> => {
  try {
    const response = await fetch(`${BASE_URL}/products?limit=${limit}&offset=${offset}`);
    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }
    return await response.json();
  } catch (error) {
    throw new Error(error instanceof Error ? error.message : 'Unknown error');
  }
};

export const fetchProductById = async (id: number): Promise<Product> => {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch product');
    }
    return await response.json();
  } catch (error) {
    throw new Error(error instanceof Error ? error.message : 'Unknown error');
  }
};