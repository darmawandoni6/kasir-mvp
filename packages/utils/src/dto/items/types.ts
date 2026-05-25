import type z from 'zod';

import type { CategorySchema } from '../categories/types';
import type { itemCreateSchema, itemSchema, itemUpdateSchema } from './schema';

export type ItemSchema = z.infer<typeof itemSchema>;
export type ItemCreateSchema = z.infer<typeof itemCreateSchema>['body'];
export type ItemUpdateSchema = z.infer<typeof itemUpdateSchema>['body'];
export type ItemsList = ItemSchema & {
  categories: Pick<CategorySchema, 'id' | 'name'>;
};
