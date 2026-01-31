import { ORDERS_URL } from "../constants";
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
        // deliverOrder: builder.mutation({
        //     query: (id) => ({
        //         url: `/orders/${id}/deliver`,
        //         method: 'PUT'
        //     }),
        //     invalidatesTags: ['Order']
        // }),
        // getMyOrders: builder.query({
        //     query: () => '/orders/myorders',
        //     providesTags: ['Order']
        // })
    })
});


export const {
    useCreateOrderMutation,
    // useDeliverOrderMutation,
    // useGetMyOrdersQuery
} = ordersApiSlice