import { configureStore} from '@reduxjs/toolkit'; //? Importing configureStore from Redux Toolkit for easier store setup.

import { apiSlice } from './slices/apiSlice.js'; //? Importing the apiSlice which contains API endpoints and reducers.


const store = configureStore({
    reducer: {
        [apiSlice.reducerPath]: apiSlice.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(apiSlice.middleware),
    devTools: true, //? Enable Redux DevTools for easier debugging.
})

export default store;