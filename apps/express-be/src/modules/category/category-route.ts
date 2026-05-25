import express from 'express';

import { authorized } from '@middleware/authorized';
import { RequestValidation } from '@middleware/request-validation';
import { categoryCreateSchema, categoryUpdateSchema } from '@repo/utils/schema';

import { controller } from './category-controller';

export const CategoriesRoutes = (app: express.Application) => {
  const route = express.Router();

  route.get('/categories', controller.getList);
  route.post('/categories', RequestValidation.validate(categoryCreateSchema), controller.create);
  route.put('/categories', RequestValidation.validate(categoryUpdateSchema), controller.update);

  app.use('/api', authorized, route);
};
