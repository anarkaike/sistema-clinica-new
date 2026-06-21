import { z } from 'zod'
import { SaleSchema } from './validation'

/**
 * Tipo de domínio derivado do schema Zod (fonte única da verdade).
 * Mantém modelo e validação sempre alinhados — evita divergências que
 * forçariam o uso de `any` na camada `data/`.
 */
export type Sale = z.infer<typeof SaleSchema>
