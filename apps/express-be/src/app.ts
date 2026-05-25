import express from 'express';

import cookieParser from 'cookie-parser';
import cors from 'cors';

import { errorHandler, methodNotAllowed } from '@middleware/error-middleware';
import { AuthRoutes } from '@module/auth/auth-route';
import { CategoriesRoutes } from '@module/category/category-route';
import { InventarisRoutes } from '@module/inventaris/inventaris-route';
import { ItemsRoutes } from '@module/items/items-route';
import { StoreRoutes } from '@module/store/store-route';
import { TransactionRoutes } from '@module/transaction/transaction-route';

export const initApp = (isProd: boolean) => {
  const app = express();

  app.use(cors({ origin: ['http://localhost:5173'], credentials: true }));
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());

  app.get('/api/status', (_, res) => {
    res.json({ status: 'online', mode: isProd ? 'production' : 'development' });
  });

  app.use(async (req, _, next) => {
    if (req.url.startsWith('/api')) {
      const waitTime = () => new Promise(resolve => setTimeout(resolve, 500));
      await waitTime();
    }
    next();
  });

  AuthRoutes(app);
  CategoriesRoutes(app);
  ItemsRoutes(app);
  InventarisRoutes(app);
  StoreRoutes(app);
  TransactionRoutes(app);

  app.use(methodNotAllowed);
  app.use(errorHandler);

  return app;
};
