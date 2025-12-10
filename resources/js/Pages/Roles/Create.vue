<template>
  <EntityFormPage
    :title="t('roles.createTitle') as string"
    :subtitle="t('roles.createSubtitle') as string"
    :saving="saving"
    :success="success"
    :error="error"
    :onSubmit="onSubmit"
    :onCancel="goBack"
  >
    <template #fields>
      <div>
        <label class="block text-sm text-neutral-600">{{ t('roles.roleName') }}</label>
        <input v-model="form.role_name" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" :placeholder="t('roles.placeholders.roleName') as string" />
      </div>
      <div>
        <label class="block text-sm text-neutral-600">{{ t('roles.slug') }}</label>
        <input v-model="form.slug" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" :placeholder="t('roles.placeholders.slug') as string" />
      </div>
      <div>
        <label class="block text-sm text-neutral-600">{{ t('roles.description') }}</label>
        <textarea v-model="form.description" class="mt-1 w-full h-24 rounded border border-neutral-300 px-3" :placeholder="t('roles.placeholders.description') as string"></textarea>
      </div>
    </template>
  </EntityFormPage>
</template>

<script setup lang="ts">
import EntityFormPage from '@components/pages/EntityFormPage.vue'
import { reactive, ref } from 'vue'
import { router } from '@inertiajs/vue3'
import { CreateRoleInput } from '../../modules/roles/domain/validation'
import { useCreateRole } from '../../modules/roles/data/queries'
import { useI18n } from 'vue-i18n'
import { translateIssues } from '../../common/i18n/zod'

const { t } = useI18n()

const form = reactive({ role_name: '', slug: '', description: '' })
const saving = ref(false)
const error = ref('')
const success = ref('')
const mutation = useCreateRole()

async function onSubmit(){
  error.value = ''
  try {
    CreateRoleInput.parse(form)
  } catch (e: any) {
    const msgs = translateIssues(e?.issues || [])
    error.value = String(msgs[0] || t('validation.invalid'))
    return
  }
  saving.value = true
  try {
    await mutation.mutateAsync({ ...form })
    success.value = t('roles.created') as string
    router.visit('/roles')
  } catch (e: any) {
    error.value = String(t('roles.saveFailed'))
  } finally {
    saving.value = false
  }
}

function goBack(){ router.visit('/roles') }
 </script>
