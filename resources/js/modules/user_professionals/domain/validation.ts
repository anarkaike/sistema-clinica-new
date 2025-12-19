import { z } from 'zod';

export const UserProfessionalSchema = z.object({
  user_professional_id: z.number().int().positive().describe('User Professional ID'),
  user_id: z.number().int().positive().describe('User ID'),
  bio: z.string().nullable().describe('Bio'),
  specialization: z.string().nullable().max(255).describe('Specialization'),
  license_number: z.string().nullable().max(50).describe('License Number'),
  created_at: z.string().describe('Created At'),
  updated_at: z.string().describe('Updated At'),
  deleted_at: z.string().nullable().describe('Deleted At'),
});

export const CreateUserProfessionalInput = z.object({
  user_id: z.number().int().positive().describe('User ID'),
  bio: z.string().nullable().describe('Bio'),
  specialization: z.string().nullable().max(255).describe('Specialization'),
  license_number: z.string().nullable().max(50).describe('License Number'),
});

export const UpdateUserProfessionalInput = z.object({
  user_id: z.number().int().positive().optional().describe('User ID'),
  bio: z.string().nullable().optional().describe('Bio'),
  specialization: z.string().nullable().max(255).optional().describe('Specialization'),
  license_number: z.string().nullable().max(50).optional().describe('License Number'),
});
