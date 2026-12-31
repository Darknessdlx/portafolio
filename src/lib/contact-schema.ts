import { z } from 'zod';

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be at most 100 characters'),
  email: z
    .string()
    .trim()
    .email('Please provide a valid email address')
    .max(160, 'Email must be at most 160 characters'),
  company: z
    .string()
    .trim()
    .max(120, 'Company must be at most 120 characters')
    .optional()
    .default(''),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters')
    .max(3000, 'Message must be at most 3000 characters'),
  website: z
    .string()
    .max(0, 'Honeypot field must remain empty')
    .optional()
    .default(''),
});

export type ContactFormInput = z.input<typeof contactSchema>;
export type ContactFormValues = z.output<typeof contactSchema>;
