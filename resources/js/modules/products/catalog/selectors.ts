import { createSelectors } from '@common/catalog/selectorsFactory';
import { useProductCatalog } from './products.store';
import { productKeys } from '../data/keys';
import { keyToString } from '@utils/keys';

export const productSelectors = createSelectors(useProductCatalog, productKeys, keyToString);
