<template>
  <Card 
    :title="t('components.buttons.paletteTitle', { appearance })"
    :subtitle="t('components.buttons.paletteSubtitle', { appearance })"
    collapsible
  >
    <div class="flex flex-wrap items-center gap-3">
      <GlobalButton :appearance="appearance" label="green" icon="Bolt" color="green" />
      <GlobalButton :appearance="appearance" label="amber" icon="Bolt" color="amber" />
      <GlobalButton :appearance="appearance" label="orange" icon="Bolt" color="orange" />
      <GlobalButton :appearance="appearance" label="red" icon="Bolt" color="red" />
      <GlobalButton :appearance="appearance" label="black" icon="Bolt" color="black" />
      <GlobalButton :appearance="appearance" label="gray" icon="Bolt" color="gray" />
      <GlobalButton :appearance="appearance" label="violet" icon="Bolt" color="violet" />
      <GlobalButton :appearance="appearance" label="pink" icon="Bolt" color="pink" />
      <GlobalButton :appearance="appearance" label="neutral" icon="Bolt" color="neutral" />
      <GlobalButton :appearance="appearance" label="yellow" icon="Bolt" color="yellow" />
      <GlobalButton :appearance="appearance" label="lime" icon="Bolt" color="lime" />
      <GlobalButton :appearance="appearance" label="emerald" icon="Bolt" color="emerald" />
      <GlobalButton :appearance="appearance" label="teal" icon="Bolt" color="teal" />
      <GlobalButton :appearance="appearance" label="cyan" icon="Bolt" color="cyan" />
      <GlobalButton :appearance="appearance" label="sky" icon="Bolt" color="sky" />
      <GlobalButton :appearance="appearance" label="indigo" icon="Bolt" color="indigo" />
      <GlobalButton :appearance="appearance" label="blue" icon="Bolt" color="blue" />
      <GlobalButton :appearance="appearance" label="fuchsia" icon="Bolt" color="fuchsia" />
      <GlobalButton :appearance="appearance" label="rose" icon="Bolt" color="rose" />
      <GlobalButton :appearance="appearance" label="slate" icon="Bolt" color="slate" />
      <GlobalButton :appearance="appearance" label="zinc" icon="Bolt" color="zinc" />
      <GlobalButton :appearance="appearance" label="stone" icon="Bolt" color="stone" />
    </div>

    <div class="flex flex-wrap items-center gap-3 mt-3">
      <GlobalButton onlyicon :appearance="appearance" icon="Bolt" color="green" />
      <GlobalButton onlyicon :appearance="appearance" icon="Bolt" color="amber" />
      <GlobalButton onlyicon :appearance="appearance" icon="Bolt" color="orange" />
      <GlobalButton onlyicon :appearance="appearance" icon="Bolt" color="red" />
      <GlobalButton onlyicon :appearance="appearance" icon="Bolt" color="black" />
      <GlobalButton onlyicon :appearance="appearance" icon="Bolt" color="gray" />
      <GlobalButton onlyicon :appearance="appearance" icon="Bolt" color="violet" />
      <GlobalButton onlyicon :appearance="appearance" icon="Bolt" color="pink" />
      <GlobalButton onlyicon :appearance="appearance" icon="Bolt" color="neutral" />
      <GlobalButton onlyicon :appearance="appearance" icon="Bolt" color="yellow" />
      <GlobalButton onlyicon :appearance="appearance" icon="Bolt" color="lime" />
      <GlobalButton onlyicon :appearance="appearance" icon="Bolt" color="emerald" />
      <GlobalButton onlyicon :appearance="appearance" icon="Bolt" color="teal" />
      <GlobalButton onlyicon :appearance="appearance" icon="Bolt" color="cyan" />
      <GlobalButton onlyicon :appearance="appearance" icon="Bolt" color="sky" />
      <GlobalButton onlyicon :appearance="appearance" icon="Bolt" color="indigo" />
      <GlobalButton onlyicon :appearance="appearance" icon="Bolt" color="blue" />
      <GlobalButton onlyicon :appearance="appearance" icon="Bolt" color="fuchsia" />
      <GlobalButton onlyicon :appearance="appearance" icon="Bolt" color="rose" />
      <GlobalButton onlyicon :appearance="appearance" icon="Bolt" color="slate" />
      <GlobalButton onlyicon :appearance="appearance" icon="Bolt" color="zinc" />
      <GlobalButton onlyicon :appearance="appearance" icon="Bolt" color="stone" />
    </div>
  </Card>
</template>

<script setup>
import Card from '@components/ui/Card.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
const props = defineProps({ appearance: { type: String, required: true } })
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>
