<script setup>
// ... outras importações
import AppGlobalModal from '@/components/ui/AppGlobalModal.vue'; // <-- Adicione esta importação
</script>

<template>
    <!-- ... o resto do seu template de layout ... -->
    <div>
        <main>
            <slot />
        </main>
    </div>
    <AppGlobalModal /> <!-- <-- Adicione esta linha antes de fechar o template -->
</template>
