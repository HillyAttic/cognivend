import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Product {
  id: string;
  sku: string;
  name: string;
  description: string;
  category: 'beverage' | 'food' | 'pharma' | 'personal-care';
  price: number;
  image: string;
  stock: number;
  unit: string;
}

interface ProductState {
  items: Product[];
  loading: boolean;
  error: string | null;
  selectedCategory: string | null;
}

const initialState: ProductState = {
  items: [],
  loading: false,
  error: null,
  selectedCategory: null,
};

export const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.items = action.payload;
      state.loading = false;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },
    setSelectedCategory: (state, action: PayloadAction<string | null>) => {
      state.selectedCategory = action.payload;
    },
  },
});

export const { setLoading, setProducts, setError, setSelectedCategory } = productSlice.actions;
export default productSlice.reducer;
