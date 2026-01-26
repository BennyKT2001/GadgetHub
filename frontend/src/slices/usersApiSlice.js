import { USERS_URL } from "../constants";
import { apiSlice } from "./apiSlice";

export const usersApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        login: builder.mutation({ //! This will be used to login the user by sending a POST request to the login endpoint
            query: (data) => ({
                url: `${USERS_URL}/auth`,
                method: 'POST',
                body: data,
            }),
        }),

        register: builder.mutation({ //! This will be used to register the user by sending a POST request to the register endpoint
            query: (data) => ({
                url: `${USERS_URL}/register`,
                method: 'POST',
                body: data,
            }),
        }),

        logout: builder.mutation({ //! This will be used to logout the user by sending a POST request to the logout endpoint
            query: () => ({
                url: `${USERS_URL}/logout`,
                method: 'POST',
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

export const { useLoginMutation, useLogoutMutation, useRegisterMutation } = usersApiSlice;

// `${USERS_URL}/auth`,