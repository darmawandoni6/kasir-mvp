import httpFetch from '@libs/http-fetch';
import type { ItemCreateSchema, ItemUpdateSchema, ItemsList } from '@repo/utils/schema';

export const ProductAPI = {
  getAll: async (): Promise<ItemsList[]> => {
    const { data } = await httpFetch.get('/items');
    return data.data;
  },

  create: async (payload: ItemCreateSchema): Promise<ItemsList> => {
    const { data } = await httpFetch.post('/items', payload);
    return data.data;
  },
  update: async (payload: ItemUpdateSchema): Promise<ItemsList> => {
    const { data } = await httpFetch.put('/items', payload);
    return data.data;
  },
};
