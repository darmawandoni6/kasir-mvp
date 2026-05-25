import express from 'express';

import { authorized } from '@middleware/authorized';
import { RequestValidation } from '@middleware/request-validation';
import { paramsTransactionSchema, paymentTransactionSchema } from '@repo/utils/schema';

import { controller } from './transaction-controller';

export const TransactionRoutes = (app: express.Application) => {
  const route = express.Router();

  route.get('/transaction', controller.listPending);
  route.post('/transaction', controller.create);
  route.post('/transaction/payment', RequestValidation.validate(paymentTransactionSchema), controller.payment);
  route.get('/transaction/history', RequestValidation.validate(paramsTransactionSchema), controller.list);
  route.get('/transaction/history/:id', controller.getTrx);
  route.get('/transaction/report', controller.report);
  route.get('/transaction/report-today', controller.reportToday);

  app.use('/api', authorized, route);
};
