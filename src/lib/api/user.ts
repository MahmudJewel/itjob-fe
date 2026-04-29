import { apiClient } from './client';

export const userApi = {
  me: () => apiClient('/users/me'),
};
