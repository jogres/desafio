import { z } from 'zod';
import { phoneSchema } from '../utils/phone.validator.js';

export const createContactSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório').max(100, 'Nome muito longo'),
  email: z.string().email('Email inválido'),
  phone: phoneSchema,
});

export const updateContactSchema = createContactSchema.partial();

export const queryParamsSchema = z.object({
  q: z.string().optional(),
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().max(100).default(10),
  sort: z.enum(['name', 'email', 'createdAt']).optional(),
  order: z.enum(['asc', 'desc']).default('asc'),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
});

export type CreateContactInput = z.infer<typeof createContactSchema>;
export type UpdateContactInput = z.infer<typeof updateContactSchema>;
export type QueryParamsInput = z.infer<typeof queryParamsSchema>;

