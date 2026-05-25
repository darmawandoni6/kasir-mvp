import express from 'express';

import { authorized } from '@middleware/authorized';
import { RequestValidation } from '@middleware/request-validation';
import { userUpdateSchema } from '@repo/utils/schema';

import { controller } from './store-controller';

export const StoreRoutes = (app: express.Application) => {
  const route = express.Router();

  route.get('/store', controller.getData);
  route.put('/store', RequestValidation.validate(userUpdateSchema), controller.update);

  app.use('/api', authorized, route);
};
