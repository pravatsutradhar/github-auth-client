import { apiSlice } from '../api/apiSlice';

export const issuesApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAssignedIssues: builder.query({
      query: () => '/issues/assigned',
      providesTags: ['Issues']
    }),
    getRepositoryIssues: builder.query({
      query: ({ owner, name }) => `/repositories/${owner}/${name}/issues`,
      providesTags: ['Issues']
    })
  })
});

export const {
  useGetAssignedIssuesQuery,
  useGetRepositoryIssuesQuery
} = issuesApiSlice;