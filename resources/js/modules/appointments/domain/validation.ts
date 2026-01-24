import { z } from 'zod'

export const AppointmentSchema = z.object({
  id: z.number(),
  business_id: z.number(),
  business_unit_id: z.number().optional().nullable(),
  user_patient_id: z.number().optional().nullable(),
  user_id: z.number().optional().nullable(),
  service_id: z.number().optional().nullable(),
  sale_item_id: z.number().optional().nullable(),
  start_time: z.string(),
  end_time: z.string(),
  service_start_time: z.string().optional().nullable(),
  service_end_time: z.string().optional().nullable(),
  status_lookup_id: z.number().optional().nullable(),
  source: z.string().optional().nullable(),
  notes_private: z.string().optional().nullable(),
  notes_public: z.string().optional().nullable(),
  updated_at: z.string().optional().nullable(),
  user_patient: z.any().optional().nullable(),
  user: z.any().optional().nullable(),
  service: z.any().optional().nullable()
})

export const CreateAppointmentInput = z.object({
  business_id: z.number(),
  business_unit_id: z.number().optional(),
  user_patient_id: z.number().optional(),
  user_id: z.number().optional(),
  service_id: z.number().optional(),
  sale_item_id: z.number().optional(),
  start_time: z.string(),
  end_time: z.string(),
  service_start_time: z.string().optional(),
  service_end_time: z.string().optional(),
  status_lookup_id: z.number().optional(),
  source: z.string().optional(),
  notes_private: z.string().optional(),
  notes_public: z.string().optional()
})

export const UpdateAppointmentInput = z.object({
  business_unit_id: z.number().optional(),
  user_patient_id: z.number().optional(),
  user_id: z.number().optional(),
  service_id: z.number().optional(),
  sale_item_id: z.number().optional(),
  start_time: z.string().optional(),
  end_time: z.string().optional(),
  service_start_time: z.string().optional(),
  service_end_time: z.string().optional(),
  status_lookup_id: z.number().optional(),
  source: z.string().optional(),
  notes_private: z.string().optional(),
  notes_public: z.string().optional()
})

