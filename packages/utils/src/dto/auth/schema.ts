import { z } from 'zod';

import { userSchema } from '../user/schema';

export const loginSchema = z.object({
  body: userSchema.pick({ email: true, password: true }),
});
