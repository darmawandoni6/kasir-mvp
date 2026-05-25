import z from 'zod';

import { TypeAdjustment } from '@repo/database/enum';

import { dateSchema } from '../shared/all';

export const typeInventorySchema = z.enum([TypeAdjustment.ADD, TypeAdjustment.DIFF]);

export const inventoryStockSchema = z
  .object({
    id: z.uuid('Invalid uuid format'),
    item_id: z.uuid('Invalid uuid format'),
    quantity: z.number().int(),
    type: typeInventorySchema,
    note: z.string(),
  })
  .extend(dateSchema.shape);

export const inventoryStockCreateSchema = z.object({
  body: inventoryStockSchema.omit({ id: true, created_at: true, updated_at: true }),
});
