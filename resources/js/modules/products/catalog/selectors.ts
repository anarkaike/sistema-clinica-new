import { createSelectors } from '@common/catalog/selectorsFactory';
import { useProductCatalog } from './products.store';

export const productSelectors = createSelectors(useProductCatalog);
