import { z } from 'zod';

export const articlesQuerySchema = z.object({
  query: z.string().optional().default(''),
  sort: z.enum(['desc', 'asc']).optional().default('desc'),
  page: z.string().optional().transform(val => parseInt(val || '1')),
  limit: z.string().optional().transform(val => parseInt(val || '5'))
});

export type ArticlesQuery = z.infer<typeof articlesQuerySchema>;