import { USERS_URL } from "../constants";
import { apiSlice } from "./apiSlice";

export const usersApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        login: builder.mutation({
            query: (data) => ({
                url: `${USERS_URL}/auth`,
                method: 'POST',
                body: data,
            }),
        }),

        // getUserDetails: builder.query({
        //     query: (userId) => ({
        //         url: `${USERS_URL}/${userId}`,
        //     }),
        //     keepUnusedDataFor: 5,
        // })
    }),
});

export const { useLoginMutation } = usersApiSlice;

// `${USERS_URL}/auth`,