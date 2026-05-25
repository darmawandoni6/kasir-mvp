import httpFetch from '@libs/http-fetch';
import type { UserSchema, UserUpdateSchema } from '@repo/utils/schema';

export const StoreAPI = {
  getData: async (): Promise<UserSchema> => {
    const { data } = await httpFetch.get('/store');

    return data.data;
  },
  update: async (payload: UserUpdateSchema): Promise<UserSchema> => {
    const { data } = await httpFetch.put('/store', payload);
    return data.data;
  },
};
