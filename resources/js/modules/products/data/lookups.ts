import { getEntityFieldOptions } from '@common/data/lookups';

export const getProductLookupOptions = () =>
  getEntityFieldOptions({
    entity: 'products',
    field: 'status',
  });
