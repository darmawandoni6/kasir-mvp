import type { NextFunction, Request, Response } from 'express';

import createHttpError from 'http-errors';

import { Bcrypt } from '@common/utils/bcrypt';
import { ResponsesAPI } from '@common/utils/response';
import type { UserUpdateSchema } from '@repo/utils/schema';

import { Service } from './store-service';

class Controller {
  private static instance: Controller;
  private service: Service;

  private constructor() {
    this.service = Service.getInstance();
  }
  static getInstance(): Controller {
    if (!this.instance) {
      this.instance = new Controller();
    }
    return this.instance;
  }

  getData = async (_: Request, res: Response, next: NextFunction) => {
    try {
      const email = res.locals.email;

      const data = await this.service.getStore(email);

      ResponsesAPI.success(res, { data });
    } catch (error) {
      next(error);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const email = res.locals.email;

      if (email !== req.body.email) {
        res.clearCookie('token');
        throw createHttpError.Unauthorized();
      }

      const body: UserUpdateSchema = {
        email: res.locals.email,
        store: req.body.store,
        address: req.body.address,
        phone: req.body.phone,
        note_struct: req.body.note_struct,
      };

      if (req.body.password) {
        body.password = Bcrypt.encrypt(req.body.password);
      }

      const data = await this.service.update(body);

      ResponsesAPI.success(res, { data });
    } catch (error) {
      next(error);
    }
  };
}

export const controller = Controller.getInstance();
