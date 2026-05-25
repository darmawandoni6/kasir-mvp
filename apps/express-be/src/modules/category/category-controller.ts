import type { NextFunction, Request, Response } from 'express';

import { ResponsesAPI } from '@common/utils/response';
import type { CategoryCreateSchema, CategoryList, CategoryUpdateSchema } from '@repo/utils/schema';

import { Service } from './category-service';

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

  getList = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data: CategoryList[] = await this.service.getAllList();
      ResponsesAPI.success(res, { message: 'get success', data });
    } catch (error) {
      next(error);
    }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const body: CategoryCreateSchema = {
        name: req.body.name,
        status: req.body.status,
      };

      const data = await this.service.create(body);

      ResponsesAPI.success(res, { message: 'create success', data });
    } catch (error) {
      next(error);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const body: CategoryUpdateSchema = {
        id: req.body.id,
        name: req.body.name,
        status: req.body.status,
      };

      const data = await this.service.update(body);

      ResponsesAPI.success(res, { message: 'update success', data });
    } catch (error) {
      next(error);
    }
  };
}

export const controller = Controller.getInstance();
