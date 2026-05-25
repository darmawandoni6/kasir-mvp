import httpFetch from '@libs/http-fetch';
import type { InventoryStockCreateSchema, ItemsList } from '@repo/utils/schema';

export const InventarisAPI = {
  create: async (payload: InventoryStockCreateSchema): Promise<ItemsList> => {
    const { data } = await httpFetch.post('/inventaris/item', payload);
    return data.data;
  },
};
