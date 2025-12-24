import { describe, it, expect, vi, beforeEach } from 'vitest'
import { registerBusiness, registerUser, getSessionContext } from '../api'
import * as httpMod from '@services/http'

vi.mock('@services/http', () => ({
  postJSON: vi.fn(),
  getJSON: vi.fn(),
}))

describe('Registration API Functions', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('registerBusiness', () => {
    it('deve chamar postJSON com payload correto', async () => {
      const mockPayload = {
        business: { name: 'Test Business' },
        unit: { email: 'unit@test.com' },
        user: { name: 'Admin', email: 'admin@test.com', password: 'password123' },
      }

      vi.spyOn(httpMod, 'postJSON').mockResolvedValueOnce({
        data: { success: true, token: 'test-token' },
      } as any)

      await registerBusiness(mockPayload)

      expect(httpMod.postJSON).toHaveBeenCalledWith('/v1/auth/register-business', mockPayload)
    })

    it('deve retornar data se disponível', async () => {
      const mockResponse = {
        data: { success: true, token: 'test-token' },
      }

      vi.spyOn(httpMod, 'postJSON').mockResolvedValueOnce(mockResponse as any)

      const result = await registerBusiness({})

      expect(result).toEqual(mockResponse.data)
    })

    it('deve retornar resposta completa se data não disponível', async () => {
      const mockResponse = { success: true, token: 'test-token' }

      vi.spyOn(httpMod, 'postJSON').mockResolvedValueOnce(mockResponse as any)

      const result = await registerBusiness({})

      expect(result).toEqual(mockResponse)
    })
  })

  describe('registerUser', () => {
    it('deve chamar postJSON com payload correto', async () => {
      const mockPayload = {
        name: 'Test User',
        email: 'test@test.com',
        password: 'password123',
        password_confirmation: 'password123',
        business_slug: 'test-business',
      }

      vi.spyOn(httpMod, 'postJSON').mockResolvedValueOnce({
        data: { success: true, token: 'test-token' },
      } as any)

      await registerUser(mockPayload)

      expect(httpMod.postJSON).toHaveBeenCalledWith('/v1/auth/register-user', mockPayload)
    })

    it('deve retornar data se disponível', async () => {
      const mockResponse = {
        data: { success: true, token: 'test-token' },
      }

      vi.spyOn(httpMod, 'postJSON').mockResolvedValueOnce(mockResponse as any)

      const result = await registerUser({})

      expect(result).toEqual(mockResponse.data)
    })

    it('deve retornar resposta completa se data não disponível', async () => {
      const mockResponse = { success: true, token: 'test-token' }

      vi.spyOn(httpMod, 'postJSON').mockResolvedValueOnce(mockResponse as any)

      const result = await registerUser({})

      expect(result).toEqual(mockResponse)
    })
  })

  describe('getSessionContext', () => {
    it('deve chamar getJSON sem headers quando businessId não fornecido', async () => {
      vi.spyOn(httpMod, 'getJSON').mockResolvedValueOnce({
        data: { user: { id: 1 } },
      } as any)

      await getSessionContext()

      expect(httpMod.getJSON).toHaveBeenCalledWith('/v1/auth/session', { headers: undefined })
    })

    it('deve chamar getJSON com X-Business-Id header quando businessId fornecido', async () => {
      vi.spyOn(httpMod, 'getJSON').mockResolvedValueOnce({
        data: { user: { id: 1 }, business: { business_id: 123 } },
      } as any)

      await getSessionContext(123)

      expect(httpMod.getJSON).toHaveBeenCalledWith('/v1/auth/session', {
        headers: { 'X-Business-Id': '123' },
      })
    })

    it('deve ignorar businessId 0 ou negativo', async () => {
      vi.spyOn(httpMod, 'getJSON').mockResolvedValueOnce({
        data: { user: { id: 1 } },
      } as any)

      await getSessionContext(0)
      expect(httpMod.getJSON).toHaveBeenCalledWith('/v1/auth/session', { headers: undefined })

      await getSessionContext(-1)
      expect(httpMod.getJSON).toHaveBeenCalledWith('/v1/auth/session', { headers: undefined })
    })

    it('deve retornar data se disponível', async () => {
      const mockResponse = {
        data: { user: { id: 1 }, business: { business_id: 123 } },
      }

      vi.spyOn(httpMod, 'getJSON').mockResolvedValueOnce(mockResponse as any)

      const result = await getSessionContext(123)

      expect(result).toEqual(mockResponse.data)
    })

    it('deve retornar resposta completa se data não disponível', async () => {
      const mockResponse = { user: { id: 1 }, business: { business_id: 123 } }

      vi.spyOn(httpMod, 'getJSON').mockResolvedValueOnce(mockResponse as any)

      const result = await getSessionContext(123)

      expect(result).toEqual(mockResponse)
    })
  })
})

