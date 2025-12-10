<template>
  <EntityFormPage
    :title="t('users.editTitle') as string"
    :subtitle="t('users.editSubtitle') as string"
    :saving="saving"
    :success="success"
    :error="error"
    :onSubmit="onSubmit"
    :onCancel="goBack"
  >
    <template #fields>
      <div v-if="loaded">
        <div>
          <label class="block text-sm text-neutral-600">{{ t('users.name') }}</label>
          <input v-model="form.name" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
        </div>
        <div>
          <label class="block text-sm text-neutral-600">{{ t('users.email') }}</label>
          <input v-model="form.email" type="email" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-sm text-neutral-600">{{ t('users.phone') }}</label>
            <input v-model="form.phone" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
          </div>
          <div>
            <label class="block text-sm text-neutral-600">{{ t('users.role') }}</label>
            <input v-model="form.role" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
          </div>
        </div>
      </div>
      <div v-else class="p-4 text-sm text-neutral-600">{{ t('common.loading') }}</div>
    </template>
  </EntityFormPage>
</template>

<script setup lang="ts">
import EntityFormPage from '@components/pages/EntityFormPage.vue'
import { reactive, ref, onMounted } from 'vue'
import { router, usePage } from '@inertiajs/vue3'
import { UpdateUserInput } from '../../modules/users/domain/validation'
import { useUpdateUser, useUserById } from '../../modules/users/data/queries'
import { useI18n } from 'vue-i18n'
import { translateIssues } from '../../common/i18n/zod'

const { t } = useI18n()
const page = usePage()
const id = Number(page.props?.id || 0)
const form = reactive({ name: '', email: '', phone: '', role: '' })
const saving = ref(false)
const error = ref('')
const success = ref('')
const loaded = ref(false)
const mutation = useUpdateUser()
const fetchQ = useUserById(0, id)

onMounted(async () => {
  try {
    const data = await fetchQ.refetch?.()
    const u = data?.data?.value || null
    if (u) {
      form.name = u.name || ''
      form.email = u.email || ''
      form.phone = u.phone || ''
      form.role = u.role || ''
      loaded.value = true
    }
  } catch {}
})

async function onSubmit(){
  error.value = ''
  try { UpdateUserInput.parse(form) } catch (e: any) { const msgs = translateIssues(e?.issues || []); error.value = String(msgs[0] || t('validation.invalid')); return }
  saving.value = true
  try {
    await mutation.mutateAsync({ id, payload: { ...form } })
    success.value = t('users.updated') as string
    router.visit('/users')
  } catch { error.value = String(t('users.saveFailed')) } finally { saving.value = false }
}

function goBack(){ router.visit('/users') }
</script>
