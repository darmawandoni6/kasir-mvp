import z from 'zod';

export const dateSchema = z.object({
  created_at: z.union([z.iso.datetime(), z.date()]).default(new Date().toISOString()),
  updated_at: z.union([z.iso.datetime(), z.date()]).default(new Date().toISOString()),
});
