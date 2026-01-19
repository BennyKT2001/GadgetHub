import { createSlice } from '@reduxjs/toolkit';

const initialState = localStorage.getItem('cart') ? JSON.parse(localStorage.getItem('cart')) : {cartItems: []};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action) => {},

        removeFromCart: (state, action) => {}
    }
})


// export const { addToCart, removeFromCart } = cartSlice.actions;

export default cartSlice.reducer;