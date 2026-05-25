import type { UserUpdateInput } from '@repo/database/model';
import { prisma } from '@repo/database/prisma';
import type { UserSchema } from '@repo/utils/schema';

export class Repository {
  private static instance: Repository;
  private User = prisma.user;

  private constructor() {}

  static getInstance(): Repository {
    if (!this.instance) {
      this.instance = new Repository();
    }
    return this.instance;
  }

  async getUser(email: string): Promise<UserSchema | null> {
    const data = await this.User.findFirst({ where: { email } });
    return data;
  }
  async update(email: string, data: UserUpdateInput): Promise<UserSchema> {
    const res = await this.User.update({ where: { email }, data });

    return res;
  }
}
