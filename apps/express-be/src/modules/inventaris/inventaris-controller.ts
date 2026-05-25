import type { NextFunction, Request, Response } from 'express';

import { ResponsesAPI } from '@common/utils/response';
import type { InventoryStockCreateSchema } from '@repo/utils/schema';

import { Service } from './inventaris-service';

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

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const body: InventoryStockCreateSchema = {
        type: req.body.type,
        item_id: req.body.item_id,
        quantity: req.body.quantity,
        note: req.body.note,
      };

      const data = await this.service.create(body);

      ResponsesAPI.success(res, { message: 'create success', data });
    } catch (error) {
      next(error);
    }
  };
}

export const controller = Controller.getInstance();
