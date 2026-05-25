import z from 'zod';

import { dateSchema } from '../shared/all';

export const itemSchema = z
  .object({
    id: z.uuid('Invalid uuid format'),
    name: z.string().min(1, 'Name is required'),
    selling_price: z.number().min(0, 'Selling price must be at least 0'),
    buying_price: z.number().min(0, 'Buying price must be at least 0'),
    stock: z.number().int().default(0),
    minimum_stock: z.number().int().default(0),
    status: z.boolean().default(true),
    category_id: z.uuid('Invalid category ID'),
  })
  .extend(dateSchema.shape);

export const itemCreateSchema = z.object({
  body: itemSchema.omit({ id: true, created_at: true, updated_at: true }),
});

export const itemUpdateSchema = z.object({
  body: itemSchema.omit({ stock: true, created_at: true, updated_at: true }),
});
