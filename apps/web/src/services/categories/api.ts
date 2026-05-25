import httpFetch from '@libs/http-fetch';
import type { CategoryCreateSchema, CategoryList, CategoryUpdateSchema } from '@repo/utils/schema';

export const CategoriesAPI = {
  getAll: async (): Promise<CategoryList[]> => {
    const { data } = await httpFetch.get('/categories');
    return data.data;
  },

  create: async (payload: CategoryCreateSchema): Promise<CategoryList> => {
    const { data } = await httpFetch.post('/categories', payload);
    return data.data;
  },
  update: async (payload: CategoryUpdateSchema): Promise<CategoryList> => {
    const { data } = await httpFetch.put('/categories', payload);
    return data.data;
  },
};
