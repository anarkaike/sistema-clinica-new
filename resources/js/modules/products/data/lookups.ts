import { getEntityFieldOptions } from '@modules/lookups/entity';

export const getProductLookupOptions = () =>
  getEntityFieldOptions({
    entity: 'products',
    field: 'status',
  });
