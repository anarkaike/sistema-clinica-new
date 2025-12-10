<template>
  <Card
    :title="`Botões com paleta de cores de aparencia do tipo '${appearance}'`"
    :subtitle="`Estilos do tipo '${appearance}' para botões com funcionalidades específicas`"
    collapsible
  >
    <div class="flex flex-wrap items-center gap-3">
      <GlobalButtonNew :appearance="appearance" label="green" icon="Bolt" color="green" />
      <GlobalButtonNew :appearance="appearance" label="amber" icon="Bolt" color="amber" />
      <GlobalButtonNew :appearance="appearance" label="orange" icon="Bolt" color="orange" />
      <GlobalButtonNew :appearance="appearance" label="red" icon="Bolt" color="red" />
      <GlobalButtonNew :appearance="appearance" label="black" icon="Bolt" color="black" />
      <GlobalButtonNew :appearance="appearance" label="gray" icon="Bolt" color="gray" />
      <GlobalButtonNew :appearance="appearance" label="violet" icon="Bolt" color="violet" />
      <GlobalButtonNew :appearance="appearance" label="pink" icon="Bolt" color="pink" />
      <GlobalButtonNew :appearance="appearance" label="neutral" icon="Bolt" color="neutral" />
      <GlobalButtonNew :appearance="appearance" label="yellow" icon="Bolt" color="yellow" />
      <GlobalButtonNew :appearance="appearance" label="lime" icon="Bolt" color="lime" />
      <GlobalButtonNew :appearance="appearance" label="emerald" icon="Bolt" color="emerald" />
      <GlobalButtonNew :appearance="appearance" label="teal" icon="Bolt" color="teal" />
      <GlobalButtonNew :appearance="appearance" label="cyan" icon="Bolt" color="cyan" />
      <GlobalButtonNew :appearance="appearance" label="sky" icon="Bolt" color="sky" />
      <GlobalButtonNew :appearance="appearance" label="indigo" icon="Bolt" color="indigo" />
      <GlobalButtonNew :appearance="appearance" label="blue" icon="Bolt" color="blue" />
      <GlobalButtonNew :appearance="appearance" label="fuchsia" icon="Bolt" color="fuchsia" />
      <GlobalButtonNew :appearance="appearance" label="rose" icon="Bolt" color="rose" />
      <GlobalButtonNew :appearance="appearance" label="slate" icon="Bolt" color="slate" />
      <GlobalButtonNew :appearance="appearance" label="zinc" icon="Bolt" color="zinc" />
      <GlobalButtonNew :appearance="appearance" label="stone" icon="Bolt" color="stone" />
    </div>

    <div class="flex flex-wrap items-center gap-3 mt-3">
      <GlobalButtonNew onlyicon :appearance="appearance" icon="Bolt" color="green" />
      <GlobalButtonNew onlyicon :appearance="appearance" icon="Bolt" color="amber" />
      <GlobalButtonNew onlyicon :appearance="appearance" icon="Bolt" color="orange" />
      <GlobalButtonNew onlyicon :appearance="appearance" icon="Bolt" color="red" />
      <GlobalButtonNew onlyicon :appearance="appearance" icon="Bolt" color="black" />
      <GlobalButtonNew onlyicon :appearance="appearance" icon="Bolt" color="gray" />
      <GlobalButtonNew onlyicon :appearance="appearance" icon="Bolt" color="violet" />
      <GlobalButtonNew onlyicon :appearance="appearance" icon="Bolt" color="pink" />
      <GlobalButtonNew onlyicon :appearance="appearance" icon="Bolt" color="neutral" />
      <GlobalButtonNew onlyicon :appearance="appearance" icon="Bolt" color="yellow" />
      <GlobalButtonNew onlyicon :appearance="appearance" icon="Bolt" color="lime" />
      <GlobalButtonNew onlyicon :appearance="appearance" icon="Bolt" color="emerald" />
      <GlobalButtonNew onlyicon :appearance="appearance" icon="Bolt" color="teal" />
      <GlobalButtonNew onlyicon :appearance="appearance" icon="Bolt" color="cyan" />
      <GlobalButtonNew onlyicon :appearance="appearance" icon="Bolt" color="sky" />
      <GlobalButtonNew onlyicon :appearance="appearance" icon="Bolt" color="indigo" />
      <GlobalButtonNew onlyicon :appearance="appearance" icon="Bolt" color="blue" />
      <GlobalButtonNew onlyicon :appearance="appearance" icon="Bolt" color="fuchsia" />
      <GlobalButtonNew onlyicon :appearance="appearance" icon="Bolt" color="rose" />
      <GlobalButtonNew onlyicon :appearance="appearance" icon="Bolt" color="slate" />
      <GlobalButtonNew onlyicon :appearance="appearance" icon="Bolt" color="zinc" />
      <GlobalButtonNew onlyicon :appearance="appearance" icon="Bolt" color="stone" />
    </div>
  </Card>
</template>

<script setup>
import Card from '@components/ui/Card.vue'
import GlobalButtonNew from '../NewComponents/GlobalButtonNew.vue'
const props = defineProps({ appearance: { type: String, required: true } })
</script>
