import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '../../../services/axiosBaseQuery';

export const booksApi = createApi({
  reducerPath: 'booksApi',
  baseQuery: axiosBaseQuery(),
  endpoints: builder => ({
    getBooks: builder.query({
      query: ({ q = 'all', startIndex = 0, maxResults = 20 } = {}) => ({
        url: '/volumes',
        params: { q, startIndex, maxResults },
      }),
      transformResponse: res =>
        (res.items ?? []).map(item => ({
          id: item.id,
          title: item.volumeInfo?.title,
          authors: item.volumeInfo?.authors ?? [],
          thumbnail: item.volumeInfo?.imageLinks?.thumbnail?.replace(
            'http://',
            'https://',
          ),
          rating: item.volumeInfo?.averageRating ?? 0,
        })),
    }),
  }),
});

export const { useGetBooksQuery } = booksApi;
