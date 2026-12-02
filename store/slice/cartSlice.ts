import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { MAX_CART_PRODUCTS, MAX_CART_QUANTITY } from "@/lib/storefront";

export type CartItem = {
  id: number;
  title: string;
  price: number;
  quantity: number;
  images?: string[];
};

export type CartState = {
  items: CartItem[];
  isOpen: boolean;
};

const initialState: CartState = { items: [], isOpen: false };

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem(state, { payload }: PayloadAction<CartItem>) {
      const existing = state.items.find((item) => item.id === payload.id);
      if (existing) {
        existing.quantity = Math.min(existing.quantity + payload.quantity, MAX_CART_QUANTITY);
      } else if (state.items.length < MAX_CART_PRODUCTS) {
        state.items.push({ ...payload, quantity: Math.min(payload.quantity, MAX_CART_QUANTITY) });
      }
      state.isOpen = true;
    },
    removeItem(state, { payload }: PayloadAction<number>) {
      state.items = state.items.filter((item) => item.id !== payload);
    },
    updateQuantity(state, { payload }: PayloadAction<{ id: number; quantity: number }>) {
      const item = state.items.find((item) => item.id === payload.id);
      if (item) item.quantity = Math.max(1, Math.min(payload.quantity, MAX_CART_QUANTITY));
    },
    clearCart(state) {
      state.items = [];
    },
    openCart(state) {
      state.isOpen = true;
    },
    closeCart(state) {
      state.isOpen = false;
    },
  },
});

export const { addItem, removeItem, updateQuantity, clearCart, openCart, closeCart } = cartSlice.actions;
export default cartSlice.reducer;
