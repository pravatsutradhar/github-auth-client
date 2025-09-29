import { apiSlice } from '../api/apiSlice';

export const repoApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    listRepos: builder.query({ 
      query: (params = {}) => {
        const { language, search, sort = 'stars', page = 1, limit = 20 } = params;
        const queryParams = new URLSearchParams();
        
        if (language && language !== 'all') queryParams.append('language', language);
        if (search) queryParams.append('search', search);
        if (sort) queryParams.append('sort', sort);
        if (page) queryParams.append('page', page);
        if (limit) queryParams.append('limit', limit);
        
        return `/repositories?${queryParams.toString()}`;
      },
      providesTags: ['Repo'] 
    }),
    getLanguages: builder.query({
      query: () => '/repositories/languages',
      providesTags: ['Language']
    }),
    getRepo: builder.query({ 
      query: ({ owner, name }) => `/repositories/${owner}/${name}`,
      providesTags: ['Repo']
    }),
    addRepoByUrl: builder.mutation({
      query: (url) => ({
        url: '/repositories',
        method: 'POST',
        body: { url }
      }),
      invalidatesTags: ['Repo']
    }),
    subscribe: builder.mutation({
      query: (repositoryId) => ({
        url: '/subscriptions',
        method: 'POST',
        body: { repositoryId }
      }),
      invalidatesTags: (result, error, arg) => [
        { type: 'Repo' },
        { type: 'Subscription' }
      ]
    }),
  }),
});

export const {
  useListReposQuery,
  useGetRepoQuery,
  useGetLanguagesQuery,
  useSubscribeMutation,
  useAddRepoByUrlMutation
} = repoApiSlice;
