<template>
  <AppShell>
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-semibold">Edit Business Unit</h1>
          <div class="text-neutral-500 text-sm">Update business unit details</div>
        </div>
        <button @click="goBack" class="h-9 px-3 rounded-md border text-sm">Cancel</button>
      </div>

      <form @submit.prevent="onSubmit" class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium mb-1">Name</label>
            <input v-model="form.name" class="w-full h-10 px-3 rounded-md border" required>
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">Email</label>
            <input v-model="form.email" type="email" class="w-full h-10 px-3 rounded-md border">
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">Phone</label>
            <input v-model="form.phone" class="w-full h-10 px-3 rounded-md border">
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">Address</label>
            <input v-model="form.address" class="w-full h-10 px-3 rounded-md border">
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">Timezone</label>
            <input v-model="form.timezone" class="w-full h-10 px-3 rounded-md border">
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">Opening Time</label>
            <input v-model="form.opening_time" type="time" class="w-full h-10 px-3 rounded-md border">
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">Closing Time</label>
            <input v-model="form.closing_time" type="time" class="w-full h-10 px-3 rounded-md border">
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">Currency</label>
            <input v-model="form.currency" class="w-full h-10 px-3 rounded-md border">
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">Tax Rate</label>
            <input v-model="form.tax_rate" type="number" step="0.01" class="w-full h-10 px-3 rounded-md border">
          </div>
        </div>

        <div class="flex gap-2">
          <button type="submit" :disabled="saving" class="h-9 px-3 rounded-md bg-violet-600 text-white text-sm disabled:opacity-50">
            {{ saving ? 'Updating...' : 'Update Business Unit' }}
          </button>
        </div>

        <div v-if="error" class="text-red-600 text-sm">{{ error }}</div>
        <div v-if="success" class="text-green-600 text-sm">{{ success }}</div>
      </form>
    </div>
  </AppShell>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import { router, usePage } from '@inertiajs/vue3'
import AppShell from '@components/layout/AppShell.vue'

const page = usePage()
const route = page.props.route || {}

const form = reactive({
  id: route.params?.id || 0,
  name: '',
  email: '',
  phone: '',
  address: '',
  timezone: '',
  opening_time: '',
  closing_time: '',
  currency: '',
  tax_rate: 0,
})

const saving = ref(false)
const error = ref('')
const success = ref('')

onMounted(() => {
  // TODO: Load data from API
  console.log('Loading business unit:', form.id)
  // Mock data
  Object.assign(form, {
    name: 'Sample Business Unit',
    email: 'unit@example.com',
    phone: '123456789',
    address: '123 Main St',
    timezone: 'America/New_York',
    opening_time: '09:00',
    closing_time: '17:00',
    currency: 'USD',
    tax_rate: 8.5,
  })
})

async function onSubmit() {
  error.value = ''
  saving.value = true
  try {
    // TODO: Implement API call
    console.log('Updating business unit:', form)
    success.value = 'Business unit updated successfully'
    setTimeout(() => {
      router.visit('/business-units')
    }, 1000)
  } catch (err) {
    error.value = 'Failed to update business unit'
  } finally {
    saving.value = false
  }
}

function goBack() {
  router.visit('/business-units')
}
</script>
