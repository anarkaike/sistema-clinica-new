<template>
  <Card 
    :title="t('theme.buttons.standardAppearance')"
    :subtitle="t('theme.buttons.standardSubtitle')"
    collapsible
  >
    <div class="flex flex-wrap items-center gap-3">
      <CreateUpdateButton :label="t('common.create')" />
      <CreateUpdateButton :label="t('common.update')" />
      <DeleteConfirmButton />
      <ViewButton />
      <ReportButton />
      <OpenCloseButton v-model:state="openState" />
      <PrimaryButton :label="t('theme.buttons.primary')" icon="Bolt" />
      <SecondaryButton :label="t('theme.buttons.secondary')" icon="X" />
      <GlobalButton :label="t('theme.buttons.confirm')" icon="Check" />
      <GlobalButton :label="t('theme.buttons.info')" icon="Info" />
      <GlobalButton :label="t('theme.buttons.warning')" icon="AlertTriangle" />
    </div>

    <div class="flex flex-wrap items-center gap-3 mt-3">
      <CreateUpdateButton onlyicon :label="t('common.create')" />
      <CreateUpdateButton onlyicon :label="t('common.update')" />
      <DeleteConfirmButton onlyicon />
      <ViewButton onlyicon />
      <ReportButton onlyicon />
      <OpenCloseButton onlyicon v-model:state="openState" />
      <PrimaryButton onlyicon :label="t('theme.buttons.primary')" icon="Bolt" />
      <SecondaryButton onlyicon :label="t('theme.buttons.secondary')" icon="X" />
      <GlobalButton onlyicon :label="t('theme.buttons.confirm')" icon="Check" />
      <GlobalButton onlyicon :label="t('theme.buttons.info')" icon="Info" />
      <GlobalButton onlyicon :label="t('theme.buttons.warning')" icon="AlertTriangle" />
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import CreateUpdateButton from '@components/ui/buttons/CreateUpdateButton.vue'
import DeleteConfirmButton from '@components/ui/buttons/DeleteConfirmButton.vue'
import ViewButton from '@components/ui/buttons/ViewButton.vue'
import ReportButton from '@components/ui/buttons/ReportButton.vue'
import OpenCloseButton from '@components/ui/buttons/OpenCloseButton.vue'
import PrimaryButton from '@components/ui/buttons/PrimaryButton.vue'
import SecondaryButton from '@components/ui/buttons/SecondaryButton.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import Card from '@components/ui/Card.vue'

const openState = ref(false)
</script>
const { t } = useI18n()
