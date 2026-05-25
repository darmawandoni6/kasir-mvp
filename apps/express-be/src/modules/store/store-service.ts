import createHttpError from 'http-errors';

import type { UserSchema, UserUpdateSchema } from '@repo/utils/schema';

import { Repository } from './store-repository';

export class Service {
  private static instance: Service;
  private repository: Repository;

  private constructor() {
    this.repository = Repository.getInstance();
  }

  static getInstance(): Service {
    if (!this.instance) {
      this.instance = new Service();
    }
    return this.instance;
  }

  async getStore(email: string): Promise<UserSchema> {
    const res = await this.repository.getUser(email);
    if (!res) throw createHttpError.NotFound('Store not found');
    res.password = '';
    return res;
  }

  async update({ email, ...data }: UserUpdateSchema): Promise<UserSchema> {
    const res = await this.repository.update(email, data);
    res.password = '';
    return res;
  }
}
