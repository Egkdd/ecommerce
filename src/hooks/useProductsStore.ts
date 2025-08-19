import { create } from "zustand";
import {
  getProducts as firebaseGetProducts,
  getProductById as firebaseGetProductById,
} from "../services/firebase";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  salePrice?: number;
  photoUrl: string;
  category: string;
}

interface ProductsState {
  products: Product[];
  loading: boolean;
  error?: string;
  fetchProducts: () => Promise<void>;
  fetchProductById: (id: string) => Promise<Product | null>;
}

export const useProductsStore = create<ProductsState>((set) => ({
  products: [],
  loading: false,
  error: undefined,

  fetchProducts: async () => {
    set({ loading: true, error: undefined });
    try {
      const result = await firebaseGetProducts();
      if (result.success) {
        set({ products: result.data });
      } else {
        set({ error: result.error ?? "Failed to fetch products" });
      }
    } catch (err: unknown) {
      set({
        error: err instanceof Error ? err.message : "Unknown error occurred",
      });
    } finally {
      set({ loading: false });
    }
  },

  fetchProductById: async (id) => {
    set({ loading: true, error: undefined });
    try {
      const result = await firebaseGetProductById(id);
      if (result.success && result.data) {
        return result.data;
      } else {
        set({ error: result.error ?? "Product not found" });
        return null;
      }
    } catch (err: unknown) {
      set({
        error: err instanceof Error ? err.message : "Unknown error occurred",
      });
      return null;
    } finally {
      set({ loading: false });
    }
  },
}));
