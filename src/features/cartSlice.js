import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] },

  reducers: {
    addToCart(state, action) {
      const item = state.items.find(i => i.id === action.payload.id);
      if (item) item.quantity++;
      else state.items.push({ ...action.payload, quantity: 1 });
    },

    decrement(state, action) {
      const item = state.items.find(i => i.id === action.payload);
      if (item.quantity > 1) item.quantity--;
      else state.items = state.items.filter(i => i.id !== action.payload);
    },

    increment(state, action) {
      const item = state.items.find(i => i.id === action.payload);
      item.quantity++;
    },
  },
});

export const { addToCart, increment, decrement } = cartSlice.actions;
export default cartSlice.reducer;
