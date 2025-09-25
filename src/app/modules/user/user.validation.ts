import { z } from 'zod';
import { USER_ROLES } from './user.constant';

const createUserValidationSchema = z.object({
  body: z.object({
    name: z
      .string({ error: 'Name is required' })
      .min(2, 'Name must be at least 2 characters'),
    email: z
      .string({ error: 'Email is required' })
      .email('Invalid email address'),
    password: z
      .string({ error: 'Password is required' })
      .min(6, 'Password must be at least 6 characters'),
    role: z
      .enum(USER_ROLES as [string, ...string[]], {
        message: 'Invalid role',
      })
      .optional()
      .default('Member'),
  }),
});

export const UserValidations = {
  createUserValidationSchema,
};
