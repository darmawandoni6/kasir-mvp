import type z from 'zod';

import type { categoryCreateSchema, categorySchema, categoryUpdateSchema } from './schema';

export type CategorySchema = z.infer<typeof categorySchema>;
export type CategoryList = CategorySchema & { _count: { items: number } };
export type CategoryCreateSchema = z.infer<typeof categoryCreateSchema>['body'];
export type CategoryUpdateSchema = z.infer<typeof categoryUpdateSchema>['body'];
