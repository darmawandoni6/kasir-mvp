import type { NextFunction, Request, Response } from 'express';

import { ResponsesAPI } from '@common/utils/response';
import type { LoginSchema } from '@repo/utils/schema';

import { AuthService } from './auth-service';

class AuthController {
  private static instance: AuthController;
  private service: AuthService;

  private constructor() {
    this.service = AuthService.getInstance();
  }
  static getInstance(): AuthController {
    if (!this.instance) {
      this.instance = new AuthController();
    }
    return this.instance;
  }

  login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user: LoginSchema = {
        email: req.body.email,
        password: req.body.password,
      };

      const data = await this.service.authLogin(user);

      res.cookie('token', data.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production', // Hanya kirim via HTTPS di production
        expires: new Date(data.expiredAt),
      });

      ResponsesAPI.success(res, { message: 'Success login', data });
    } catch (error) {
      next(error);
    }
  };
}

export const controller = AuthController.getInstance();
