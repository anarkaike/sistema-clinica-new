import { createEntityApi } from '@common/api/entityApiFactory';
import type { Product } from '../domain/model';

const normalize = (entity: any, business_id: number): Product => ({
  product_id: entity.product_id,
  business_id: entity.business_id || String(business_id),
  name: entity.name,
  sku: entity.sku,
  description: entity.description,
  price: entity.price,
  is_active: entity.is_active,
  created_by: entity.created_by,
  updated_by: entity.updated_by,
  deleted_by: entity.deleted_by,
});

const api = createEntityApi({
  basePath: '/api/products',
  normalizeListItem: normalize,
  normalizeById: normalize,
});

export const listProducts = api.list;
export const listProductsNoCache = api.listNoCache;
export const getProduct = api.getById;
export const createProduct = api.create;
export const updateProduct = api.update;
export const removeProduct = api.remove;
export const syncProducts = api.syncDelta;
