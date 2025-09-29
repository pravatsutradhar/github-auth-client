import { apiSlice } from '../api/apiSlice';

export const subscriptionApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getUserSubscriptions: builder.query({
      query: () => '/subscriptions',
      providesTags: ['Subscription']
    }),
    updateSubscription: builder.mutation({
      query: ({ subscriptionId, ...body }) => ({
        url: `/subscriptions/${subscriptionId}`,
        method: 'PUT',
        body
      }),
      invalidatesTags: ['Subscription']
    }),
    unsubscribe: builder.mutation({
      query: (subscriptionId) => ({
        url: `/subscriptions/${subscriptionId}`,
        method: 'DELETE'
      }),
      invalidatesTags: ['Subscription', 'Repo']
    })
  })
});

export const {
  useGetUserSubscriptionsQuery,
  useUpdateSubscriptionMutation,
  useUnsubscribeMutation
} = subscriptionApiSlice;