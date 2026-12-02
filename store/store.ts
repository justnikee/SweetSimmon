import { configureStore, combineReducers } from "@reduxjs/toolkit";
import cartReducer, { type CartState } from "./slice/cartSlice";
import filterReducer from "./slice/filterSlice";
import searchReducer from "./slice/searchSlice";
import {
  createTransform, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER,
} from "redux-persist";
import { MAX_CART_PRODUCTS, MAX_CART_QUANTITY } from "@/lib/storefront";

const rootReducer = combineReducers({ cart: cartReducer, filter: filterReducer, searchBar: searchReducer });
export type RootState = ReturnType<typeof rootReducer>;

const storage = {
  async getItem(key: string) {
    return window.localStorage.getItem(key);
  },
  async setItem(key: string, value: string) {
    window.localStorage.setItem(key, value);
  },
  async removeItem(key: string) {
    window.localStorage.removeItem(key);
  },
};

const cartTransform = createTransform<CartState, Pick<CartState, "items">>(
  (cart) => ({ items: cart.items }),
  ({ items }) => ({
    items: Array.isArray(items) ? items
      .filter((item) => item && Number.isSafeInteger(item.id) && item.id > 0 &&
        typeof item.title === "string" && Number.isFinite(item.price) && item.price >= 0 &&
        Number.isSafeInteger(item.quantity) && item.quantity > 0)
      .slice(0, MAX_CART_PRODUCTS)
      .map(({ id, title, price, quantity, images }) => ({
        id, title, price, quantity: Math.min(quantity, MAX_CART_QUANTITY),
        images: Array.isArray(images) ? images.filter((image) => typeof image === "string" && image).slice(0, 1) : [],
      })) : [],
    isOpen: false,
  }),
  { whitelist: ["cart"] }
);

export function makeStore() {
  return configureStore({
    reducer: persistReducer<RootState>({
      key: "root",
      storage,
      whitelist: ["cart"],
      transforms: [cartTransform],
    }, rootReducer),
    middleware: (defaults) => defaults({
      serializableCheck: { ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER] },
    }),
  });
}

export type AppStore = ReturnType<typeof makeStore>;
