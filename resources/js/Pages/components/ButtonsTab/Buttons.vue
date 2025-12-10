<template>
  <div>
    <SpecializedButtonCard />
    <DefaultButtonCard />
    <ButtonColorPaletteCard appearance="solid" />
    <ButtonColorPaletteCard appearance="outline" />
    <ButtonColorPaletteCard appearance="soft" />
    <ButtonColorPaletteCard appearance="ghost" />
  </div>
</template>

<script setup>
import SpecializedButtonCard from './SpecializedButtonCard.vue'
import ButtonColorPaletteCard from './ButtonColorPaletteCard.vue'
import DefaultButtonCard from './DefaultButtonCard.vue'
</script>
