import { z } from 'zod'
import { ServicePackageItemSchema } from './validation'

export type ServicePackageItem = z.infer<typeof ServicePackageItemSchema>
