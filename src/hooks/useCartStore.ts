import { create } from "zustand";
import toast from "react-hot-toast";
import {
  addToCart,
  getCartItems,
  updateCartItemQuantity,
  removeCartItem,
  clearCart,
} from "../services/firebase";

export interface CartItem {
  id: string;
  name?: string;
  quantity: number;
  product?: {
    id: string;
    name: string;
    description: string;
    price: number;
    salePrice?: number;
    photoUrl: string;
  };
}

interface CartState {
  items: CartItem[];
  totalQuantity: number;
  setCart: (items: CartItem[]) => void;
  addItem: (
    item: { id: string; name?: string; quantity: number },
    userId: string
  ) => Promise<void>;
  getCart: (userId: string) => Promise<void>;
  updateItemQuantity: (
    userId: string,
    itemId: string,
    newQuantity: number
  ) => Promise<void>;
  removeItem: (userId: string, itemId: string) => Promise<void>;
  clearCart: (userId: string) => Promise<void>;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  totalQuantity: 0,

  setCart: (items) => {
    const validItems = items.filter(
      (item): item is CartItem =>
        item &&
        typeof item.id === "string" &&
        typeof item.quantity === "number" &&
        item.quantity > 0
    );
    const totalQuantity = validItems.reduce((sum, i) => sum + i.quantity, 0);
    set({ items: validItems, totalQuantity });
  },

  addItem: async (item, userId) => {
    if (!userId) {
      toast.error("Please sign in to add to cart");
      return;
    }
    if (!item?.id || item.quantity <= 0) return;

    try {
      const existingItem = get().items.find((i) => i.id === item.id);

      if (existingItem) {
        await updateCartItemQuantity(
          userId,
          existingItem.id,
          existingItem.quantity + item.quantity
        );
      } else {
        await addToCart(userId, item.id, item.quantity);
      }

      await get().getCart(userId);
      toast.success(`Added ${item.quantity} item(s) to cart!`);
    } catch (error) {
      toast.error(
        `Failed to add to cart: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    }
  },

  getCart: async (userId) => {
    if (!userId) return;
    try {
      const result = await getCartItems(userId);
      if (result.success) {
        set({
          items: result.data,
          totalQuantity: result.data.reduce((sum, i) => sum + i.quantity, 0),
        });
      } else {
        set({ items: [], totalQuantity: 0 });
      }
    } catch (error) {
      console.error("Failed to fetch cart:", error);
      set({ items: [], totalQuantity: 0 });
      toast.error("Failed to load cart");
    }
  },

  updateItemQuantity: async (userId, itemId, newQuantity) => {
    if (!userId || newQuantity < 1) return;
    try {
      await updateCartItemQuantity(userId, itemId, newQuantity);
      set((state) => {
        const updatedItems = state.items.map((i) =>
          i.id === itemId ? { ...i, quantity: newQuantity } : i
        );
        return {
          items: updatedItems,
          totalQuantity: updatedItems.reduce((sum, i) => sum + i.quantity, 0),
        };
      });
    } catch (error) {
      toast.error(
        `Failed to update quantity: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    }
  },

  removeItem: async (userId, itemId) => {
    if (!userId || !itemId) return;
    try {
      await removeCartItem(userId, itemId);
      set((state) => {
        const updatedItems = state.items.filter((i) => i.id !== itemId);
        return {
          items: updatedItems,
          totalQuantity: updatedItems.reduce((sum, i) => sum + i.quantity, 0),
        };
      });
      toast.success("Item removed from cart");
    } catch (error) {
      toast.error(
        `Failed to remove item: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    }
  },

  clearCart: async (userId) => {
    if (!userId) return;
    try {
      await clearCart(userId);
      set({ items: [], totalQuantity: 0 });
      toast.success("Cart cleared successfully");
    } catch (error) {
      toast.error(
        `Failed to clear cart: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    }
  },
}));
