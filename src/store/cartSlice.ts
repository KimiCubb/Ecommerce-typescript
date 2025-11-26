import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { CartItem, Product } from "../types/product";

interface CartState {
  items: CartItem[];
  total: number;
}

const loadCartFromStorage = (): CartState => {
  try {
    const cartData = sessionStorage.getItem("shopping-cart");
    if (cartData) {
      const parsedCart = JSON.parse(cartData);

      const total = parsedCart.items.reduce(
        (sum: number, item: CartItem) => sum + item.price * item.quantity,
        0
      );
      return {
        items: parsedCart.items,
        total: total,
      };
    }
  } catch (error) {
    console.error("Failed to load cart from sessionStorage:", error);
  }
  return {
    items: [],
    total: 0,
  };
};

const saveCartToStorage = (state: CartState) => {
  try {
    sessionStorage.setItem("shopping-cart", JSON.stringify(state));
  } catch (error) {
    console.error("Failed to save cart to sessionStorage:", error);
  }
};

const initialState: CartState = loadCartFromStorage();

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }

      state.total = state.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      saveCartToStorage(state);
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      state.total = state.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      saveCartToStorage(state);
    },
    updateQuantity: (
      state,
      action: PayloadAction<{ id: number; quantity: number }>
    ) => {
      const item = state.items.find((item) => item.id === action.payload.id);
      if (item) {
        item.quantity = action.payload.quantity;
        if (item.quantity <= 0) {
          state.items = state.items.filter((i) => i.id !== action.payload.id);
        }
      }
      state.total = state.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      saveCartToStorage(state);
    },
    clearCart: (state) => {
      state.items = [];
      state.total = 0;

      saveCartToStorage(state);
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
