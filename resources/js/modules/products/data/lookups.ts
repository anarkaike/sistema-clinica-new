import { getEntityFieldOptions } from '@modules/lookups/entity';

export const getProductLookupOptions = () =>
  getEntityFieldOptions('products', 'status');
