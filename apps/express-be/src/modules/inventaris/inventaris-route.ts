import express from 'express';

import { authorized } from '@middleware/authorized';
import { RequestValidation } from '@middleware/request-validation';
import { inventoryStockCreateSchema } from '@repo/utils/schema';

import { controller } from './inventaris-controller';

export const InventarisRoutes = (app: express.Application) => {
  const route = express.Router();

  route.post('/inventaris/item', RequestValidation.validate(inventoryStockCreateSchema), controller.create);

  app.use('/api', authorized, route);
};
