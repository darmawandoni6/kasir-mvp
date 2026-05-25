import httpFetch from '@libs/http-fetch';
import type { LoginSchema } from '@repo/utils/schema';

export const AuthAPI = {
  login: async (body: LoginSchema) => {
    await httpFetch.post('/login', body);
  },
};
