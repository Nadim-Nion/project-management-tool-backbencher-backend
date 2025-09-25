import { z } from 'zod';

const createProjectValidationSchema = z.object({
  body: z.object({
    name: z
      .string({ error: 'Project name is required' })
      .min(2, 'Project name must be at least 2 characters'),
    description: z
      .string()
      .max(500, 'Description can be at most 500 characters')
      .optional(),
    created_by: z.string({ error: 'User Id is required' }),
  }),
});

const updateProjectValidationSchema = z.object({
  body: z.object({
    name: z
      .string({ error: 'Project name is required' })
      .min(2, 'Project name must be at least 2 characters').optional(),
    description: z
      .string()
      .max(500, 'Description can be at most 500 characters')
      .optional(),
    created_by: z.string({ error: 'User Id is required' }).optional(),
  }),
});

export const ProjectValidations = {
  createProjectValidationSchema,
  updateProjectValidationSchema
};
