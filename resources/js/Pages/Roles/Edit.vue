<template>
  <EntityFormPage
    :title="t('roles.editTitle') as string"
    :subtitle="t('roles.editSubtitle') as string"
    :saving="saving"
    :success="success"
    :error="error"
    :onSubmit="onSubmit"
    :onCancel="goBack"
  >
    <template #fields>
      <div v-if="loaded">
        <div>
          <label class="block text-sm text-neutral-600">{{ t('roles.roleName') }}</label>
          <input v-model="form.role_name" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
        </div>
        <div>
          <label class="block text-sm text-neutral-600">{{ t('roles.slug') }}</label>
          <input v-model="form.slug" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
        </div>
        <div>
          <label class="block text-sm text-neutral-600">{{ t('roles.description') }}</label>
          <textarea v-model="form.description" class="mt-1 w-full h-24 rounded border border-neutral-300 px-3"></textarea>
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
import { UpdateRoleInput } from '../../modules/roles/domain/validation'
import { useUpdateRole, useRoleById } from '../../modules/roles/data/queries'
import { useI18n } from 'vue-i18n'
import { translateIssues } from '../../common/i18n/zod'

const { t } = useI18n()

const page = usePage()
const id = Number(page.props?.id || 0)
const form = reactive({ role_name: '', slug: '', description: '' })
const saving = ref(false)
const error = ref('')
const success = ref('')
const loaded = ref(false)
const mutation = useUpdateRole()
const fetchQ = useRoleById(0, id)

onMounted(async () => {
  try {
    const data = await fetchQ.refetch?.()
    const r = data?.data?.value || null
    if (r) {
      form.role_name = r.role_name || ''
      form.slug = r.slug || ''
      form.description = r.description || ''
      loaded.value = true
    }
  } catch {}
})

async function onSubmit(){
  error.value = ''
  try { UpdateRoleInput.parse(form) } catch (e: any) { const msgs = translateIssues(e?.issues || []); error.value = String(msgs[0] || t('validation.invalid')); return }
  saving.value = true
  try {
    await mutation.mutateAsync({ id, payload: { ...form } })
    success.value = t('roles.updated') as string
    router.visit('/roles')
  } catch { error.value = String(t('roles.saveFailed')) } finally { saving.value = false }
}

function goBack(){ router.visit('/roles') }
</script>
