import { createCatalogStore } from '@common/catalog/catalogFactory';
import { keyToString } from '@utils/keys';

export const useProductCatalog = createCatalogStore<any>('products', 'catalog.products', keyToString);
