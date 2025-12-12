import { describe, it, expect, vi } from 'vitest'
import * as httpMod from '../../../services/http'
import { refreshToken } from '../data/api'

describe('auth api', () => {
  it('refreshToken delega para http e normaliza retorno', async () => {
    vi.spyOn(httpMod, 'postJSON').mockResolvedValueOnce({ token: 'new', refreshToken: 'rt2', expiresAt: 123 } as any)
    const res = await refreshToken('rt')
    expect(res).toMatchObject({ token: 'new', refreshToken: 'rt2', expiresAt: 123 })
  })
})

