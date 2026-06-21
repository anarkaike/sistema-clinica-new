import { z } from 'zod'

export const BusinessSchema = z.object({
  id: z.number(),
  name: z.string(),
  business_id: z.number().optional(), // Adicionado para compatibilidade com a refatoração
  // Adicione outros campos relevantes para Business aqui
})

export type Business = z.infer<typeof BusinessSchema>

export const CreateBusinessInput = z.object({
  name: z.string(),
  // Adicione outros campos para criação de Business
})

export const UpdateBusinessInput = z.object({
  name: z.string().optional(),
  // Adicione outros campos para atualização de Business
})
