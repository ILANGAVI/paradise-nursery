import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    // Add a plant, or increase its quantity if it is already in the cart.
    addItem: (state, action) => {
      const product = action.payload;
      const existing = state.items.find((item) => item.id === product.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...product, quantity: 1 });
      }
    },
    // Remove a plant from the cart by its id.
    removeItem: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    // Set a plant's quantity to the supplied value.
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find((product) => product.id === id);
      if (!item) return;
      if (quantity <= 0) {
        state.items = state.items.filter((product) => product.id !== id);
      } else {
        item.quantity = quantity;
      }
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions;

// Aliases keep the alternative component naming convenient.
export const addToCart = addItem;
export const removeFromCart = removeItem;
export const increaseQuantity = (id) => updateQuantity({ id, quantity: 1 });
export const decreaseQuantity = (id) => updateQuantity({ id, quantity: 0 });

export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);
export const selectCartTotal = (state) =>
  state.cart.items.reduce((total, item) => total + item.price * item.quantity, 0);

export default cartSlice.reducer;
