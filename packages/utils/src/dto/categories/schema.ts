import z from 'zod';

import { dateSchema } from '../shared/all';

export const categorySchema = z
  .object({
    id: z.uuid('Invalid uuid format'),
    name: z.string().min(1, 'Name is required'),
    status: z.boolean().default(true),
  })
  .extend(dateSchema.shape);

export const categoryCreateSchema = z.object({
  body: categorySchema.omit({ id: true, created_at: true, updated_at: true }),
});

export const categoryUpdateSchema = z.object({
  body: categorySchema.omit({
    created_at: true,
    updated_at: true,
  }),
});
