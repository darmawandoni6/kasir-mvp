import express from 'express';

import { authorized } from '@middleware/authorized';
import { RequestValidation } from '@middleware/request-validation';
import { itemCreateSchema, itemUpdateSchema } from '@repo/utils/schema';

import { controller } from './items-controller';

export const ItemsRoutes = (app: express.Application) => {
  const route = express.Router();

  route.get('/items', controller.getList);
  route.post('/items', RequestValidation.validate(itemCreateSchema), controller.create);
  route.put('/items', RequestValidation.validate(itemUpdateSchema), controller.update);
  route.get('/items/minimum-stock', controller.minimumStock);

  app.use('/api', authorized, route);
};
