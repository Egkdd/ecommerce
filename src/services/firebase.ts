import { initializeApp } from "firebase/app";
import {
  getFirestore,
  Firestore,
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import type { FirebaseStorage } from "firebase/storage";
import type { Auth } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
export const db: Firestore = getFirestore(app);
export const storage: FirebaseStorage = getStorage(app);
export const auth: Auth = getAuth(app);

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  salePrice?: number;
  photoUrl: string;
  category: string;
}

export interface CartItem {
  id: string;
  userId: string;
  productId: string;
  quantity: number;
  product: Product;
}

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
  subtotal: number;
  photoUrl: string;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  totalPrice: number;
  createdAt: string;
  status: string;
}

export const getProducts = async (): Promise<
  { success: true; data: Product[] } | { success: false; error: string | null }
> => {
  try {
    const querySnapshot = await getDocs(collection(db, "products"));
    const products: Product[] = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      name: doc.data().name as string,
      description: doc.data().description as string,
      price: doc.data().price as number,
      salePrice: doc.data().salePrice as number | undefined,
      photoUrl: doc.data().photoUrl as string,
      category: (doc.data().category as string) || "Uncategorized",
    }));
    console.log("Products fetched:", products);
    return { success: true, data: products };
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : null;
    console.error("Error fetching products:", errorMessage);
    return { success: false, error: errorMessage };
  }
};

export async function getProductById(
  id: string
): Promise<{ success: boolean; data?: Product; error?: string }> {
  try {
    const docRef = doc(db, "products", id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const data = docSnap.data();
      return {
        success: true,
        data: {
          id: docSnap.id,
          name: data.name,
          description: data.description,
          price: data.price,
          salePrice: data.salePrice ?? undefined,
          photoUrl: data.photoUrl,
          category: data.category || "Uncategorized",
        },
      };
    } else {
      return { success: false, error: "Product not found" };
    }
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
}

export const addToCart = async (
  userId: string,
  productId: string,
  quantity: number = 1
) => {
  try {
    if (quantity <= 0) {
      return { success: false, error: "Quantity must be greater than 0" };
    }

    const itemsRef = collection(db, `carts/${userId}/items`);
    const querySnapshot = await getDocs(itemsRef);

    const existingItem = querySnapshot.docs.find(
      (doc) => doc.data().productId === productId
    );

    if (existingItem) {
      const itemRef = doc(db, `carts/${userId}/items/${existingItem.id}`);
      const currentQuantity = existingItem.data().quantity || 0;
      await updateDoc(itemRef, { quantity: currentQuantity + quantity });
    } else {
      await addDoc(itemsRef, {
        userId,
        productId,
        quantity,
      });
    }

    return { success: true };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
};

export const getCartItems = async (
  userId: string
): Promise<
  { success: true; data: CartItem[] } | { success: false; error: string | null }
> => {
  try {
    const cartSnapshot = await getDocs(collection(db, `carts/${userId}/items`));
    const cartItems: CartItem[] = [];

    for (const cartDoc of cartSnapshot.docs) {
      const cartData = cartDoc.data();
      const productRef = doc(db, "products", cartData.productId);
      const productSnap = await getDoc(productRef);

      if (productSnap.exists()) {
        cartItems.push({
          id: cartDoc.id,
          userId: cartData.userId as string,
          productId: cartData.productId as string,
          quantity: cartData.quantity as number,
          product: {
            id: productSnap.id,
            name: productSnap.data().name as string,
            description: productSnap.data().description as string,
            price: productSnap.data().price as number,
            salePrice: productSnap.data().salePrice ?? undefined,
            photoUrl: productSnap.data().photoUrl as string,
            category:
              (productSnap.data().category as string) || "Uncategorized",
          },
        });
      }
    }

    console.log("Cart items fetched:", cartItems);
    return { success: true, data: cartItems };
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : null;
    console.error("Error fetching cart items:", errorMessage);
    return { success: false, error: errorMessage };
  }
};

export const signUp = async (
  email: string,
  password: string,
  displayName: string,
  photo?: File | null
) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    let photoUrl = "";

    if (photo) {
      const storageRef = ref(
        storage,
        `profilePhotos/${userCredential.user.uid}_${Date.now()}`
      );
      await uploadBytes(storageRef, photo);
      photoUrl = await getDownloadURL(storageRef);
    }

    await updateProfile(userCredential.user, {
      displayName,
      photoURL: photoUrl || null,
    });

    console.log("User signed up:", userCredential.user.uid);
    return { success: true, user: userCredential.user };
  } catch (error: unknown) {
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error occurred";
    console.error("Error signing up:", errorMessage);
    return { success: false, error: errorMessage };
  }
};

export const signIn = async (email: string, password: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    console.log("User signed in:", userCredential.user.uid);
    return { success: true, user: userCredential.user };
  } catch (error: unknown) {
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error occurred";
    console.error("Error signing in:", errorMessage);
    return { success: false, error: errorMessage };
  }
};

export const updateCartItemQuantity = async (
  userId: string,
  itemId: string,
  newQuantity: number
) => {
  try {
    const itemRef = doc(db, `carts/${userId}/items/${itemId}`);
    await updateDoc(itemRef, { quantity: newQuantity });
    return { success: true };
  } catch (error) {
    console.error("Error updating cart item quantity:", error);
    return { success: false, error: (error as Error).message };
  }
};

export const removeCartItem = async (userId: string, itemId: string) => {
  try {
    const itemRef = doc(db, `carts/${userId}/items/${itemId}`);
    await deleteDoc(itemRef);
    return { success: true };
  } catch (error) {
    console.error("Error removing cart item:", error);
    return { success: false, error: (error as Error).message };
  }
};

export const clearCart = async (userId: string) => {
  try {
    const cartRef = collection(db, `carts/${userId}/items`);
    const snapshot = await getDocs(cartRef);

    const deletions = snapshot.docs.map((docSnap) =>
      deleteDoc(doc(db, `carts/${userId}/items/${docSnap.id}`))
    );

    await Promise.all(deletions);
    return { success: true };
  } catch (error) {
    console.error("Error clearing cart:", error);
    return { success: false, error: (error as Error).message };
  }
};

export const createOrder = async (
  userId: string,
  items: OrderItem[],
  totalPrice: number
) => {
  try {
    const orderData = {
      userId,
      items,
      totalPrice,
      createdAt: new Date().toISOString(),
      status: "pending",
    };

    const docRef = await addDoc(collection(db, "orders"), orderData);

    return { success: true, orderId: docRef.id };
  } catch (error) {
    console.error("Error creating order:", error);
    return { success: false, error: (error as Error).message };
  }
};

export const getOrders = async (
  userId: string
): Promise<
  { success: true; data: Order[] } | { success: false; error: string | null }
> => {
  try {
    const querySnapshot = await getDocs(collection(db, `orders`));
    const orders: Order[] = querySnapshot.docs
      .filter((doc) => doc.data().userId === userId)
      .map((doc) => ({
        id: doc.id,
        userId: doc.data().userId as string,
        items: doc.data().items as OrderItem[],
        totalPrice: doc.data().totalPrice as number,
        createdAt: doc.data().createdAt as string,
        status: doc.data().status as string,
      }));

    console.log("Orders fetched:", orders);
    return { success: true, data: orders };
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : null;
    console.error("Error fetching orders:", errorMessage);
    return { success: false, error: errorMessage };
  }
};
