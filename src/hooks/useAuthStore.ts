import { create } from "zustand";
import {
  auth,
  signUp as firebaseSignUp,
  signIn as firebaseSignIn,
} from "../services/firebase";
import { onAuthStateChanged } from "firebase/auth";
import type { User } from "firebase/auth";

interface AuthState {
  user: User | null;
  loading: boolean;
  error?: string;
  signUp: (
    email: string,
    password: string,
    displayName: string,
    photo?: File | null
  ) => Promise<{ success: boolean; error?: string }>;
  signIn: (
    email: string,
    password: string
  ) => Promise<{ success: boolean; error?: string }>;
  signOut: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: false,
  error: undefined,

  signUp: async (email, password, displayName, photo) => {
    set({ loading: true, error: undefined });
    try {
      const result = await firebaseSignUp(email, password, displayName, photo);
      if (result.success && result.user) set({ user: result.user });
      else set({ error: result.error || "Sign up failed" });
      return result;
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : "Unknown error";
      set({ error: errorMsg });
      return { success: false, error: errorMsg };
    } finally {
      set({ loading: false });
    }
  },

  signIn: async (email, password) => {
    set({ loading: true, error: undefined });
    try {
      const result = await firebaseSignIn(email, password);
      if (result.success && result.user) set({ user: result.user });
      else set({ error: result.error || "Sign in failed" });
      return result;
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : "Unknown error";
      set({ error: errorMsg });
      return { success: false, error: errorMsg };
    } finally {
      set({ loading: false });
    }
  },

  signOut: async () => {
    try {
      await auth.signOut();
      set({ user: null });
    } catch (err: unknown) {
      console.error("Error signing out:", err);
      set({ error: err instanceof Error ? err.message : "Unknown error" });
    }
  },
}));

onAuthStateChanged(auth, (currentUser) => {
  useAuthStore.setState({ user: currentUser });
});

export default useAuthStore;
