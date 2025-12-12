import { createCatalogStore } from '../../../common/catalog/catalogFactory'
import { keyToString } from '../data/keys'
import type { MarketVertical } from '../domain/model'

export const useMarketVerticalsCatalog = createCatalogStore<MarketVertical>('market_verticals', 'catalog.market_verticals', keyToString)

