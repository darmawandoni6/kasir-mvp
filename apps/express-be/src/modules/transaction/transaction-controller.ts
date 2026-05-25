import type { NextFunction, Request, Response } from 'express';

import { ResponsesAPI } from '@common/utils/response';
import type { ParamsTransactionSchema, PaymentTransactionSchema } from '@repo/utils/schema';

import { Service } from './transaction-service';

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

  create = async (_: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.service.create();

      ResponsesAPI.success(res, { message: 'success create', data });
    } catch (error) {
      next(error);
    }
  };

  payment = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { transaction, items } = req.body;
      const payload: PaymentTransactionSchema = {
        transaction: {
          id: transaction.id,
          invoice_number: transaction.invoice_number,
          chance: transaction.chance,
          payment_receive: transaction.payment_receive,
          payment_type: transaction.payment_type,
          status: 'PENDING',
        },
        items: items,
      };

      const data = await this.service.payment(payload);

      ResponsesAPI.success(res, { data });
    } catch (error) {
      next(error);
    }
  };

  list = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const params: ParamsTransactionSchema = {
        limit: Number(req.query.limit),
        cursor: req.query.cursor as string,
        search: req.query.search as string,
      };

      const data = await this.service.list(params);
      ResponsesAPI.success(res, { message: 'Success get list', data });
    } catch (error) {
      next(error);
    }
  };

  getTrx = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.service.getTransaction(req.params.id as string);
      ResponsesAPI.success(res, { message: 'Success get trx', data });
    } catch (error) {
      next(error);
    }
  };

  listPending = async (_: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.service.listPending();
      ResponsesAPI.success(res, { message: 'Success get list', data });
    } catch (error) {
      next(error);
    }
  };

  report = async (_: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.service.report();
      ResponsesAPI.success(res, { message: 'Success get report', data });
    } catch (error) {
      next(error);
    }
  };

  reportToday = async (_: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.service.reportToday();
      ResponsesAPI.success(res, { message: 'Success get report', data });
    } catch (error) {
      next(error);
    }
  };
}

export const controller = Controller.getInstance();
