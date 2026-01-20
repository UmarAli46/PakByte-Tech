import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { type ProductItem, type ProductsState } from "./types";

// Fetches from the external GitHub API
export const fetchProducts = createAsyncThunk<ProductItem[]>(
  "products/fetch", 
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch("https://umarali46.github.io/JSONAPI/db.json");
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      const data = await response.json();
      // Extract the 'products' array from the JSON object
      return data.products; 
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState: ProductsState = {
  items: [],
  status: 'idle',
  error: null
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => { 
        state.status = 'loading'; 
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload; // action.payload is now data.products
        state.error = null;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string || "Error fetching data";
      });
  }
});

export default productsSlice.reducer;