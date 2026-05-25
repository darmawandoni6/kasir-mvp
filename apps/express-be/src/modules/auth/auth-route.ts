import express from 'express';

import { RequestValidation } from '@middleware/request-validation';
import { loginSchema } from '@repo/utils/schema';

import { controller } from './auth-controller';

export const AuthRoutes = (app: express.Application) => {
  const route = express.Router();

  route.post('/login', RequestValidation.validate(loginSchema), controller.login);

  app.use('/api', route);
};
