import { z } from 'zod'

export interface Business {
  id: number
  name: string
  // Adicione outros campos relevantes para Business aqui
}

export const BusinessSchema = z.object({
  id: z.number(),
  name: z.string(),
  business_id: z.number().optional(), // Adicionado para compatibilidade com a refatoração
  // Adicione outros campos relevantes para Business aqui
})

export const CreateBusinessInput = z.object({
  name: z.string(),
  // Adicione outros campos para criação de Business
})

export const UpdateBusinessInput = z.object({
  name: z.string().optional(),
  // Adicione outros campos para atualização de Business
})
