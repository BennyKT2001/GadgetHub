import { configureStore} from '@reduxjs/toolkit'; //? Importing configureStore from Redux Toolkit for easier store setup.

import { apiSlice } from './slices/apiSlice.js'; //? Importing the apiSlice which contains API endpoints and reducers.
import cartSliceReducer from './slices/cartSlice.js'; //? Importing the cart slice reducer.

import authSliceReducer from './slices/authSlice.js'; //? Importing the auth slice reducer.


const store = configureStore({
    reducer: {
        [apiSlice.reducerPath]: apiSlice.reducer,
        cart: cartSliceReducer,
        auth: authSliceReducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(apiSlice.middleware),
    devTools: true, //? Enable Redux DevTools for easier debugging.
})

export default store;