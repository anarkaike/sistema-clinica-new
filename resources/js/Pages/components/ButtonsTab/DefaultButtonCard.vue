<template>
  <Card 
    :title="t('components.buttons.default.title')"
    :subtitle="t('components.buttons.default.subtitle')"
    collapsible
  >
    <div class="flex flex-wrap items-center gap-3">
      <CreateUpdateButton :label="t('components.buttons.default.register')" />
      <CreateUpdateButton :label="t('components.buttons.default.update')" />
      <DeleteConfirmButton />
      <ViewButton />
      <ReportButton />
      <OpenCloseButton v-model:state="openState" />
      <PrimaryButton :label="t('components.buttons.default.primary')" icon="Bolt" />
      <SecondaryButton :label="t('components.buttons.default.secondary')" icon="X" />
      <GlobalButton :label="t('components.buttons.default.confirm')" icon="Check" />
      <GlobalButton :label="t('components.buttons.default.info')" icon="Info" />
      <GlobalButton :label="t('components.buttons.default.warning')" icon="AlertTriangle" />
    </div>

    <div class="flex flex-wrap items-center gap-3 mt-3">
      <CreateUpdateButton onlyicon :label="t('components.buttons.default.register')" />
      <CreateUpdateButton onlyicon :label="t('components.buttons.default.update')" />
      <DeleteConfirmButton onlyicon />
      <ViewButton onlyicon />
      <ReportButton onlyicon />
      <OpenCloseButton onlyicon v-model:state="openState" />
      <PrimaryButton onlyicon :label="t('components.buttons.default.primary')" icon="Bolt" />
      <SecondaryButton onlyicon :label="t('components.buttons.default.secondary')" icon="X" />
      <GlobalButton onlyicon :label="t('components.buttons.default.confirm')" icon="Check" />
      <GlobalButton onlyicon :label="t('components.buttons.default.info')" icon="Info" />
      <GlobalButton onlyicon :label="t('components.buttons.default.warning')" icon="AlertTriangle" />
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import CreateUpdateButton from '@components/ui/buttons/CreateUpdateButton.vue'
import DeleteConfirmButton from '@components/ui/buttons/DeleteConfirmButton.vue'
import ViewButton from '@components/ui/buttons/ViewButton.vue'
import ReportButton from '@components/ui/buttons/ReportButton.vue'
import OpenCloseButton from '@components/ui/buttons/OpenCloseButton.vue'
import PrimaryButton from '@components/ui/buttons/PrimaryButton.vue'
import SecondaryButton from '@components/ui/buttons/SecondaryButton.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import Card from '@components/ui/Card.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const openState = ref(false)
</script>
