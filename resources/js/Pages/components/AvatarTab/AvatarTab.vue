<template>
  <div>
    <SessionHeader title="Avatar" subtitle="Imagens, letras, grupos e estilos" />
    <div class="max-h-[calc(100vh-350px)] overflow-y-auto space-y-3 pr-5">
      <AvatarPlayground />
      <Card title="Tamanhos e Formas" subtitle="Circle e square" headerIcon="User">
        <div class="flex flex-wrap gap-3 items-center">
          <AntAvatar :size="64" text="A" />
          <AntAvatar size="large" text="B" />
          <AntAvatar text="C" />
          <AntAvatar size="small" text="D" />
          <AntAvatar shape="square" :size="64" text="SQ" />
          <AntAvatar shape="square" size="large" text="L" />
          <AntAvatar shape="square" text="M" />
          <AntAvatar shape="square" size="small" text="S" />
        </div>
      </Card>

      <Card title="Letras e Cores" subtitle="Backgrounds custom" headerIcon="Palette">
        <div class="flex flex-wrap gap-2">
          <AntAvatar v-for="(c,i) in colorList" :key="i" :style="{ backgroundColor: c }" :text="letters[i%letters.length]" />
        </div>
      </Card>

      <Card title="Gap de Letras" subtitle="Ajuste de gap" headerIcon="LetterCase">
        <div class="flex flex-wrap gap-3 items-center">
          <AntAvatar size="large" :style="{ backgroundColor: '#f56a00' }" :gap="4" text="U" />
          <AntAvatar size="large" :style="{ backgroundColor: '#7265e6' }" :gap="3" text="Lucy" />
          <AntAvatar size="large" :style="{ backgroundColor: '#ffbf00' }" :gap="2" text="Tom" />
          <AntAvatar size="large" :style="{ backgroundColor: '#00a2ae' }" :gap="1" text="Edward" />
        </div>
      </Card>

      <Card title="Imagens" subtitle="Avatares de imagem" headerIcon="Image">
        <div class="flex flex-wrap gap-2">
          <AntAvatar v-for="k in 12" :key="k" :src="`https://xsgames.co/randomusers/avatar.php?g=pixel&key=${k}`" />
        </div>
      </Card>

      <Card title="Grupos" subtitle="Max count e estilos" headerIcon="Users">
        <div class="space-y-3">
          <AntAvatarGroup :items="[{ src: img(1) }, { text: 'K', shape: 'circle', size: 'default' }, { text: 'U' }, { text: 'A' }]" />
          <a-divider />
          <AntAvatarGroup :max-count="2" :max-style="{ color: '#f56a00', backgroundColor: '#fde3cf' }" :items="[{ src: img(2) }, { text: 'K' }, { text: 'U' }, { text: 'A' }]" />
          <a-divider />
          <AntAvatarGroup :max-count="2" size="large" :max-style="{ color: '#f56a00', backgroundColor: '#fde3cf' }" :items="[{ src: img(3) }, { text: 'K' }, { text: 'U' }, { text: 'A' }]" />
          <a-divider />
          <AntAvatarGroup :max-count="2" max-popover-trigger="click" size="large" :max-style="{ color: '#f56a00', backgroundColor: '#fde3cf', cursor: 'pointer' }" :items="[{ src: img(4) }, { text: 'K' }, { text: 'U' }, { text: 'A' }]" />
          <a-divider />
          <AntAvatarGroup shape="square" :items="[{ text: 'A' }, { text: 'B' }, { text: 'C' }, { text: 'D' }]" />
        </div>
      </Card>

      <Card title="Avatar com Badge" subtitle="Status e contador" headerIcon="Badge">
        <div class="flex flex-wrap gap-4 items-center">
          <AntBadgeWrap :count="5"><AntAvatar :src="img(5)" /></AntBadgeWrap>
          <AntBadgeWrap dot><AntAvatar :style="{ backgroundColor: '#1890ff' }" text="A" /></AntBadgeWrap>
          <AntBadgeWrap status="success"><AntAvatar :style="{ backgroundColor: '#87d068' }" text="U" /></AntBadgeWrap>
          <AntBadgeWrap status="processing"><AntAvatar :style="{ backgroundColor: '#7265e6' }" text="P" /></AntBadgeWrap>
          <AntBadgeWrap status="error"><AntAvatar :style="{ backgroundColor: '#f56a00' }" text="E" /></AntBadgeWrap>
        </div>
      </Card>
    </div>
  </div>
  
</template>

<script setup>
import SessionHeader from '@components/layout/SessionHeader.vue'
import Card from '@components/ui/Card.vue'
import AntAvatar from '@components/ui/AntAvatar.vue'
import AntAvatarGroup from '@components/ui/AntAvatarGroup.vue'
import AntBadgeWrap from '@components/ui/AntBadgeWrap.vue'
import AvatarPlayground from './AvatarPlayground.vue'
const letters = ['A','B','C','D','E','F','G','H','I','J','K','L']
const colorList = ['#f56a00', '#7265e6', '#ffbf00', '#00a2ae', '#1890ff', '#87d068', '#eb2f96', '#faad14', '#13c2c2', '#2f54eb', '#52c41a', '#f5222d']
const img = (k) => `https://xsgames.co/randomusers/avatar.php?g=pixel&key=${k}`
</script>
