import { z } from 'zod';
import type { Product, CreateProductInput, UpdateProductInput } from './model';

export const ProductSchema: z.ZodSchema<Product> = z.object({
  product_id: z.number(),
  business_id: z.string(),
  name: z.string(),
  sku: z.string().nullable(),
  description: z.string().nullable(),
  price: z.number(),
  is_active: z.boolean(),
  created_by: z.number().nullable(),
  updated_by: z.number().nullable(),
  deleted_by: z.number().nullable(),
});

export const CreateProductSchema: z.ZodSchema<CreateProductInput> = ProductSchema.omit({
  product_id: true,
});

export const UpdateProductSchema: z.ZodSchema<UpdateProductInput> = CreateProductSchema.partial();
