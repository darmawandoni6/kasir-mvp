import z from 'zod';

import { dateSchema } from '../shared/all';

export const userSchema = z
  .object({
    email: z.email('Invalid email format').max(255, 'Email too long'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    phone: z.string().regex(/^(\+?\d{1,3}[-.]?)?\(?\d{3}\)?[-.]?\d{3}[-.]?\d{4}$/, 'Invalid phone number'),
    store: z.string().min(1, 'Store name is required'),
    address: z.string().min(1, 'Address is required'),
    note_struct: z.string(),
  })
  .extend(dateSchema.shape);

export const userUpdateSchema = z.object({
  body: userSchema
    .omit({
      password: true,
      created_at: true,
      updated_at: true,
    })
    .extend({
      password: userSchema.shape.password.optional(),
    }),
});
