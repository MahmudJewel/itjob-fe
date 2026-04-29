import { apiClient } from './client';

export const questionApi = {
  list: () => apiClient('/questions'),
  byId: (id: string) => apiClient(`/questions/${id}`),
};
