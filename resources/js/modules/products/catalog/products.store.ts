import { createCatalogStore } from '@common/catalog/catalogFactory';
import { productKeys } from '../data/keys';

export const useProductCatalog = createCatalogStore({
  entity: 'products',
  keys: productKeys,
});
