<template>
  <a-form layout="vertical" class="space-y-4">
    <div class="flex gap-4">
      <div class="md:w-[40%]">
        <FormField
          id="service_category_name"
          v-model:value="form.name"
          :label="t('common.name')"
          name="name"
          :help="errors?.name"
          :validateStatus="errors?.name ? 'error' : ''"
        />

        <div class="space-y-2">
          <div class="flex gap-2 items-end">
            <FormField
              id="service_category_image"
              v-model:value="form.image"
              type="image"
              imageVariant="square"
              class="flex-1"
              :label="t('common.image')"
            />

            <div>
              <FormField
                id="service_category_color"
                v-model:value="form.color"
                type="color"
                :label="t('common.color')"
                class="w-auto mb-3"
              />

              <FormField
                id="service_category_icon"
                v-model:value="form.icon"
                type="icon"
                :label="t('common.icon')"
                class="w-auto"
              />
            </div>
          </div>
        </div>

        <div class="flex justify-center mt-4">
          <FormField
            id="service_category_active"
            v-model:value="form.is_active"
            type="switch"
            :label="t('common.active')"
          />
        </div>
      </div>

    <FormField
        class="flex-auto"
        id="service_category_description"
        v-model:value="form.description"
        type="richtext"
        :label="t('common.description')"
        name="description"
      />
    </div>
  </a-form>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import FormField from '@components/forms/FormField.vue'
import ImageUploadField from '@components/forms/ImageUploadField.vue'

const { t } = useI18n()

defineProps({
  form: { type: Object, required: true },
  errors: { type: Object, default: () => ({}) }
})
</script>


