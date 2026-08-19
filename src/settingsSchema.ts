import { z } from 'zod';

export const settingsSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be 50 characters or fewer'),
  email: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .email('Enter a valid email address'),
  notifications: z.boolean(),
});

export type SettingsFormValues = z.infer<typeof settingsSchema>;