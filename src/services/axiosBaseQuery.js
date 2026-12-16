import { apiService } from './apiService';

export const axiosBaseQuery =
  () =>
  async ({ url, method = 'GET', params, data }) => {
    try {
      const result = await apiService({ url, method, params, data });
      return { data: result.data };
    } catch (e) {
      return {
        error: {
          data: e.response?.data || e.message,
        },
      };
    }
  };
