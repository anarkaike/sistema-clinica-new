import { describe, it, expect, vi } from 'vitest'
import { createEntityModule } from '../moduleFactory'
import * as httpMod from '../../../services/http'

describe('createEntityModule basePath', () => {
  it('businesses update uses /v1/businesses/{id}', async () => {
    vi.spyOn(httpMod, 'putJSON').mockResolvedValueOnce({ id: 10 } as any)
    const mod = createEntityModule('businesses')
    await mod.api.update(10, { colors: { brand: '#000000' } })
    const call = (httpMod.putJSON as any).mock.calls[0]
    expect(call[0]).toBe('/v1/businesses/10')
  })
})

