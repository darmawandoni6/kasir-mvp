import createHttpError from 'http-errors';

import { Bcrypt } from '@common/utils/bcrypt';
import { generateToken } from '@common/utils/token';
import type { LoginResponse, LoginSchema } from '@repo/utils';

import { AuthRepository } from './auth-repository';

export class AuthService {
  private static instance: AuthService;
  private authRepository: AuthRepository;

  private constructor() {
    this.authRepository = AuthRepository.getInstance();
  }

  static getInstance(): AuthService {
    if (!this.instance) {
      this.instance = new AuthService();
    }
    return this.instance;
  }

  async authLogin(user: LoginSchema): Promise<LoginResponse> {
    const res = await this.authRepository.getUser(user.email);

    const message = 'email/password is wrong';

    if (!res) {
      throw createHttpError.NotFound(message);
    }

    const match = Bcrypt.compare(user.password, res.password);
    if (!match) {
      throw createHttpError.NotFound(message);
    }

    const token = generateToken({
      email: user.email,
    });

    const expiredAt = new Date(); // Now
    expiredAt.setDate(expiredAt.getDate() + 30);

    return { token, expiredAt: expiredAt.toISOString() };
  }
}
