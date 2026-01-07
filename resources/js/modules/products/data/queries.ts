import { createEntityQueries } from '@common/queries/entityQueriesFactory';
import { productKeys } from './keys';
import { listProducts, getProduct, createProduct, updateProduct, removeProduct, syncProducts } from './api';
import { useProductCatalog } from '../catalog/products.store';

export const productQueries = createEntityQueries({
  keys: productKeys,
  api: {
    list: listProducts,
    get: getProduct,
    create: createProduct,
    update: updateProduct,
    remove: removeProduct,
    sync: syncProducts,
  },
  useCatalog: useProductCatalog,
  placeholderFilter: (item, term) => {
    const t = term?.toLowerCase() ?? '';
    return t === '' ? true : JSON.stringify(item).toLowerCase().includes(t);
  },
});
