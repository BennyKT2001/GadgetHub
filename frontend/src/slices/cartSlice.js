import { createSlice } from '@reduxjs/toolkit';

const initialState = localStorage.getItem('cart') ? JSON.parse(localStorage.getItem('cart')) : {cartItems: []};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const item = action.payload;
            const existItem = state.cartItems.find(x => x._id === item._id);

            if (existItem) {
                state.cartItems = state.cartItems.map((x) => 
                    x._id === existItem._id ? item : x
                );
            } else {
                state.cartItems = [...state.cartItems, item];
            }

            //! Calculate items price
            state.itemsPrice = state.cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

            //! Calculate shipping price
            state.shippingPrice = state.itemsPrice > 200 ? 0 : 20;

            //! Calculate tax price
            state.taxPrice = Number((0.15 * state.itemsPrice).toFixed(2));

            //! Calculate total price
            state.totalPrice = Number((state.itemsPrice + state.shippingPrice + state.taxPrice).toFixed(2));

            localStorage.setItem('cart', JSON.stringify(state));
        },

        removeFromCart: (state, action) => {},
    }
})


export const { addToCart, removeFromCart } = cartSlice.actions;

export default cartSlice.reducer;