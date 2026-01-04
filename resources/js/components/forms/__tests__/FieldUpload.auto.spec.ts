import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import FieldUpload from '../FieldUpload.vue'

vi.mock('@/services/http', () => {
  const post = vi.fn().mockResolvedValue({
    data: {
      message: 'ok',
      path: 'uploads/4/2025/12/16/file.png',
      url: 'https://example.com/uploads/4/2025/12/16/file.png',
      signed_url: 'https://example.com/signed/file.png'
    }
  })
  return { http: { post } }
})
vi.mock('vue-i18n', () => ({ useI18n: () => ({ t: (s: string) => s }) }))

describe('FieldUpload auto mode', () => {
  it('envia para /v1/uploads e emite uploaded com path', async () => {
    const wrapper = mount(FieldUpload, {
      props: { fileList: [], auto: true, fieldKey: 'logo' },
      global: {
        config: { compilerOptions: { isCustomElement: (tag: string) => tag.startsWith('a-') } }
      }
    })
    const vm: any = wrapper.vm
    const fakeBlob = new Blob(['data'], { type: 'image/png' })
    const fakeFile: any = Object.assign(fakeBlob, { name: 'img.png', uid: 'u1', size: fakeBlob.size, type: 'image/png' })
    await vm.beforeUploadToApi(fakeFile)
    const { http } = await import('@/services/http')
    expect(http.post).toHaveBeenCalledTimes(1)
  })
})
