<template>
  <EntityFormPage
    :title="t('users.createTitle') as string"
    :subtitle="t('users.createSubtitle') as string"
    :saving="saving"
    :success="success"
    :error="error"
    :onSubmit="onSubmit"
    :onCancel="goBack"
  >
    <template #fields>
      <div>
        <label class="block text-sm text-neutral-600">{{ t('users.name') }}</label>
        <input v-model="form.name" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" :placeholder="t('users.placeholders.name') as string" />
      </div>
      <div>
        <label class="block text-sm text-neutral-600">{{ t('users.email') }}</label>
        <input v-model="form.email" type="email" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" :placeholder="t('components.form.emailPlaceholder') as string" />
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-sm text-neutral-600">{{ t('users.phone') }}</label>
          <input v-model="form.phone" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
        </div>
        <div>
          <label class="block text-sm text-neutral-600">{{ t('users.role') }}</label>
          <input v-model="form.role" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" :placeholder="t('users.placeholders.role') as string" />
        </div>
      </div>
    </template>
  </EntityFormPage>
</template>

<script setup lang="ts">
import EntityFormPage from '@components/pages/EntityFormPage.vue'
import { reactive, ref } from 'vue'
import { router } from '@inertiajs/vue3'
import { CreateUserInput } from '@modules/users/domain/validation'
import { useCreateUser } from '@modules/users/data/queries'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { useI18n } from 'vue-i18n'
import { translateIssues } from '@common/i18n/zod'
import { storeToRefs } from 'pinia'

const { t } = useI18n()
const auth = useAuthStore(pinia)
const { businessId } = storeToRefs(auth)

const form = reactive({ business_id: businessId.value, name: '', email: '', phone: '', role: '' })
const saving = ref(false)
const error = ref('')
const success = ref('')
const mutation = useCreateUser()

async function onSubmit(){
  error.value = ''
  try { CreateUserInput.parse(form) } catch (e: any) { const msgs = translateIssues(e?.issues || []); error.value = String(msgs[0] || t('validation.invalid')); return }
  saving.value = true
  try {
    await mutation.mutateAsync({ ...form })
    success.value = t('users.created') as string
    router.visit('/users')
  } catch { error.value = String(t('users.saveFailed')) } finally { saving.value = false }
}

function goBack(){ router.visit('/users') }
</script>
