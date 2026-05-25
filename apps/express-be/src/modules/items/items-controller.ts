import type { NextFunction, Request, Response } from 'express';

import { ResponsesAPI } from '@common/utils/response';
import type { ItemCreateSchema, ItemUpdateSchema } from '@repo/utils/schema';

import { Service } from './items-service';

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
      const data = await this.service.getAllList();

      ResponsesAPI.success(res, { message: 'get success', data });
    } catch (error) {
      next(error);
    }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const body: ItemCreateSchema = {
        name: req.body.name,
        selling_price: req.body.selling_price,
        buying_price: req.body.buying_price,
        stock: req.body.stock,
        minimum_stock: req.body.minimum_stock,
        status: req.body.status,
        category_id: req.body.category_id,
      };

      const data = await this.service.create(body);

      ResponsesAPI.success(res, { message: 'create success', data });
    } catch (error) {
      next(error);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const body: ItemUpdateSchema = {
        id: req.body.id,
        name: req.body.name,
        selling_price: req.body.selling_price,
        buying_price: req.body.buying_price,
        minimum_stock: req.body.minimum_stock,
        status: req.body.status,
        category_id: req.body.category_id,
      };

      const data = await this.service.update(body);

      ResponsesAPI.success(res, { message: 'update success', data });
    } catch (error) {
      next(error);
    }
  };

  minimumStock = async (_: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.service.minimumStock();
      ResponsesAPI.success(res, { message: 'get success', data });
    } catch (error) {
      next(error);
    }
  };
}

export const controller = Controller.getInstance();
