import type z from 'zod';

import type { inventoryStockCreateSchema, inventoryStockSchema, typeInventorySchema } from './schema';

export type InventoryStockSchema = z.infer<typeof inventoryStockSchema>;
export type InventoryStockCreateSchema = z.infer<typeof inventoryStockCreateSchema>['body'];
export type TypeInventorySchema = z.infer<typeof typeInventorySchema>;
