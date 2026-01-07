import { createEntityApi } from '@common/api/entityApiFactory';
import type { Product } from '../domain/model';
import { productKeys } from './keys';

const api = createEntityApi<Product>({
  baseUrl: '/api/products',
  entityKey: productKeys.base(),
  normalize: (entity) => ({
    id: entity.product_id,
    product_id: entity.product_id,
    business_id: entity.business_id,
    name: entity.name,
    sku: entity.sku,
    description: entity.description,
    price: entity.price,
    is_active: entity.is_active,
    created_by: entity.created_by,
    updated_by: entity.updated_by,
    deleted_by: entity.deleted_by,
  }),
});

export const listProducts = api.list;
export const getProduct = api.get;
export const createProduct = api.create;
export const updateProduct = api.update;
export const removeProduct = api.remove;
export const syncProducts = api.sync;
