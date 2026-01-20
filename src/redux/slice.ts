import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ProductItem, CartState } from "./types";

const initialState: CartState = {
  item: localStorage.getItem("cartItems") 
    ? JSON.parse(localStorage.getItem("cartItems") as string) 
    : [],
  value: 0
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<ProductItem>) => {
      const exists = state.item.find(i => i.id === action.payload.id);
      if (!exists) {
        state.item.push({ ...action.payload, quantity: 1 });
        localStorage.setItem("cartItems", JSON.stringify(state.item));
      }
    },
    removeItem: (state, action: PayloadAction<ProductItem>) => {
      state.item = state.item.filter(item => item.id !== action.payload.id);
      localStorage.setItem("cartItems", JSON.stringify(state.item));
    },
    clearAllItems: (state) => {
      state.item = [];
      localStorage.removeItem("cartItems");
    }
  }
});

export const { addItem, removeItem, clearAllItems } = cartSlice.actions;
export default cartSlice.reducer;