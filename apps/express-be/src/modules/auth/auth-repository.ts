import { prisma } from '@repo/database/prisma';
import type { UserSchema } from '@repo/utils/schema';

export class AuthRepository {
  private static instance: AuthRepository;
  private User = prisma.user;

  private constructor() {}

  static getInstance(): AuthRepository {
    if (!this.instance) {
      this.instance = new AuthRepository();
    }
    return this.instance;
  }

  async isEmailRegistered(email: string): Promise<boolean> {
    const count = await this.User.count({ where: { email } });
    return count > 0;
  }

  async getUser(email: string): Promise<UserSchema | null> {
    const data = await this.User.findFirst({ where: { email } });
    return data;
  }
}
