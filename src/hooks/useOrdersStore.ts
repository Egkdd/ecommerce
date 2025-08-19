import { create } from "zustand";
import {
  getOrders as firebaseGetOrders,
  createOrder as firebaseCreateOrder,
} from "../services/firebase";
import type { Order, OrderItem } from "../services/firebase";

interface OrdersState {
  orders: Order[];
  loading: boolean;
  error?: string;
  fetchOrders: (userId: string) => Promise<void>;
  createOrder: (
    userId: string,
    items: OrderItem[],
    totalPrice: number
  ) => Promise<string | null>;
}

export const useOrdersStore = create<OrdersState>((set) => ({
  orders: [],
  loading: false,
  error: undefined,

  fetchOrders: async (userId) => {
    set({ loading: true, error: undefined });
    try {
      const result = await firebaseGetOrders(userId);
      if (result.success) {
        set({ orders: result.data });
      } else {
        set({ error: result.error ?? "Failed to fetch orders" });
      }
    } catch (err: unknown) {
      set({
        error: err instanceof Error ? err.message : "Unknown error occurred",
      });
    } finally {
      set({ loading: false });
    }
  },

  createOrder: async (userId, items, totalPrice) => {
    set({ loading: true, error: undefined });
    try {
      const result = await firebaseCreateOrder(userId, items, totalPrice);
      if (result.success && result.orderId) {
        set((state) => ({
          orders: [
            ...state.orders,
            {
              id: result.orderId,
              userId,
              items,
              totalPrice,
              createdAt: new Date().toISOString(),
              status: "pending",
            },
          ],
        }));
        return result.orderId;
      } else {
        set({ error: result.error ?? "Failed to create order" });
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
