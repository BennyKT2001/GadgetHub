export const addDecimal = (num) => {
  return Number((Math.round(num * 100) / 100).toFixed(2));
};


export const updateCart = (state) => {
    //! Calculate items price
            state.itemsPrice = addDecimal(state.cartItems.reduce((acc, item) => acc + item.price * item.qty, 0));

            //! Calculate shipping price
            state.shippingPrice = addDecimal(state.itemsPrice > 200 ? 0 : 20);

            //! Calculate tax price
            state.taxPrice = addDecimal(0.15 * state.itemsPrice);

            //! Calculate total price
            state.totalPrice = Number((state.itemsPrice + state.shippingPrice + state.taxPrice).toFixed(2));

            localStorage.setItem('cart', JSON.stringify(state));

            return state;
};