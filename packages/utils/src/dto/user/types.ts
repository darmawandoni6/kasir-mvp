import type z from 'zod';

import type { userSchema, userUpdateSchema } from './schema';

export type UserSchema = z.infer<typeof userSchema>;
export type UserUpdateSchema = z.infer<typeof userUpdateSchema>['body'];
