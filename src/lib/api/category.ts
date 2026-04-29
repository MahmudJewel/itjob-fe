import { apiClient } from './client';

export const categoryApi = {
  list: () => apiClient('/categories'),
};
