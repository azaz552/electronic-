import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [
    { id: 1, name: "iPhone 14", price: 12000, image: "iphone.jpg" },
    { id: 2, name: "Samsung S22", price: 9500, image: "s22.jpg" },
    { id: 3, name: "HP Laptop", price: 8000, image: "hp.jpg" },
  ],
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
});

export default productsSlice.reducer;
