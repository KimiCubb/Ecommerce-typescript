import { useQuery } from "@tanstack/react-query";
import type { Product } from "../types/product";

const API_BASE_URL = "https://fakestoreapi.com";

// Fetch all products
export const useProducts = () => {
  return useQuery({
    queryKey: ["products"],
    queryFn: async (): Promise<Product[]> => {
      const response = await fetch(`${API_BASE_URL}/products`);
      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }
      return response.json();
    },
  });
};

// Fetch products by category
export const useProductsByCategory = (category: string) => {
  return useQuery({
    queryKey: ["products", "category", category],
    queryFn: async (): Promise<Product[]> => {
      const response = await fetch(
        `${API_BASE_URL}/products/category/${category}`
      );
      if (!response.ok) {
        throw new Error(`Failed to fetch products for category: ${category}`);
      }
      return response.json();
    },
    enabled: !!category,
  });
};

// Fetch all categories
export const useCategories = () => {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async (): Promise<string[]> => {
      const response = await fetch(`${API_BASE_URL}/products/categories`);
      if (!response.ok) {
        throw new Error("Failed to fetch categories");
      }
      return response.json();
    },
  });
};

// Fetch single product
export const useProduct = (id: number) => {
  return useQuery({
    queryKey: ["product", id],
    queryFn: async (): Promise<Product> => {
      const response = await fetch(`${API_BASE_URL}/products/${id}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch product with id: ${id}`);
      }
      return response.json();
    },
    enabled: !!id,
  });
};
