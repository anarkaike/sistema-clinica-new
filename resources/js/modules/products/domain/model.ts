export interface Product {
  product_id: number;
  business_id: string;
  name: string;
  sku: string;
  description: string;
  price: number;
  is_active: boolean;
  created_by: number;
  updated_by: number;
  deleted_by: number;
}

export interface CreateProductInput extends Omit<Product, 'product_id'> {}
export interface UpdateProductInput extends Partial<CreateProductInput> {}
