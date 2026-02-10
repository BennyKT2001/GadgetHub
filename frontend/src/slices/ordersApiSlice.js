import { ORDERS_URL, PAYPAL_CLIENT_URL } from "../constants";
import { apiSlice } from "./apiSlice";

export const ordersApiSlice = apiSlice.injectEndpoints({ //! This helps to inject endpoints into the API slice, meaning that the endpoints will be added to the API slice.
    endpoints: (builder) => ({ //? This is where the endpoints will be defined.
        CreateOrder: builder.mutation({
            query: (order) => ({
                url: ORDERS_URL,
                method: 'POST',
                body: {...order}
            }),
            // invalidatesTags: ['Order']
        }),
        getOrderDetails: builder.query({
            query: (orderId) => ({
                url: `${ORDERS_URL}/${orderId}`,
            }),
            keepUnusedDataFor: 5,
        }),
        payOrder: builder.mutation({
            query: ({orderId, details}) => ({
                url: `${ORDERS_URL}/${orderId}/pay`,
                method: 'PUT',
                body: {...details}
            }),
            // invalidatesTags: ['Order']
        }),
        getPayPalClientId : builder.query({
            query: () => ({
                url: PAYPAL_CLIENT_URL,
            }),
            keepUnusedDataFor: 5,
        }),

        getMyOrders: builder.query({
            query: () => ({
                url: `${ORDERS_URL}/myorders`,
            }),
            keepUnusedDataFor: 5,
        }),

        getOrders: builder.query({
            query: ({keyword,pageNumber}) => ({
                url: ORDERS_URL,
                params: {keyword,pageNumber},
            }),
            keepUnusedDataFor: 5,
            providesTags: ['Order'],
        }),
        
        deliverOrder: builder.mutation({
            query: (orderId) => ({
                url: `${ORDERS_URL}/${orderId}/deliver`,
                method: 'PUT',
            }),
            // invalidatesTags: ['Order']
        }),
    })
});


export const {
    useCreateOrderMutation, 
    useGetOrderDetailsQuery, 
    usePayOrderMutation, 
    useGetPayPalClientIdQuery, 
    useGetMyOrdersQuery,
    useGetOrdersQuery,
    useDeliverOrderMutation 
} = ordersApiSlice;