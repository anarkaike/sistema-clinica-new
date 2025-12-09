<template>
  <div>
    <SessionHeader title="Tags & Badges" subtitle="Categoria e status" />
    <div class="max-h-[calc(100vh-350px)] overflow-y-auto space-y-3 pr-5">
      <TagsBadgesPlayground />
      <Card title="Tags básicas" subtitle="closable e link" headerIcon="Tags">
        <div class="flex flex-wrap gap-2 items-center">
          <AntTagWrap text="Tag 1" />
          <AntTagWrap><a href="https://www.antdv.com">Link</a></AntTagWrap>
          <AntTagWrap closable text="Tag 2" />
          <AntTagWrap closable text="Prevent Default" />
        </div>
      </Card>

      <Card title="Cores" subtitle="Presets e custom" headerIcon="Palette">
        <div class="flex flex-wrap gap-2 items-center">
          <AntTagWrap v-for="c in presets" :key="c" :color="c" :text="c" />
          <AntTagWrap color="#f50" text="#f50" />
          <AntTagWrap color="#2db7f5" text="#2db7f5" />
          <AntTagWrap color="#87d068" text="#87d068" />
          <AntTagWrap color="#108ee9" text="#108ee9" />
        </div>
      </Card>

      <Card title="Checkable" subtitle="Seleção de tópicos" headerIcon="Check">
        <div class="flex flex-wrap gap-2 items-center">
          <AntCheckableTag v-for="tag in topics" :key="tag" v-model:checked="checked[tag]">{{ tag }}</AntCheckableTag>
        </div>
      </Card>

      <Card title="Status" subtitle="success, processing, error, warning, default" headerIcon="Activity">
        <div class="flex flex-wrap gap-2 items-center">
          <AntTagWrap color="success" text="success" />
          <AntTagWrap color="processing" text="processing" />
          <AntTagWrap color="error" text="error" />
          <AntTagWrap color="warning" text="warning" />
          <AntTagWrap color="default" text="default" />
        </div>
      </Card>

      <Card title="Badges básico" subtitle="count e overflowCount" headerIcon="Badge">
        <div class="flex flex-wrap gap-6 items-center">
          <AntBadgeWrap :count="5"><a-button>Inbox</a-button></AntBadgeWrap>
          <AntBadgeWrap :count="0" show-zero><a-button>Zero</a-button></AntBadgeWrap>
          <AntBadgeWrap :count="99" :overflow-count="10"><a-button>Overflow 10</a-button></AntBadgeWrap>
          <AntBadgeWrap :count="120" :overflow-count="99"><a-button>Overflow 99</a-button></AntBadgeWrap>
        </div>
      </Card>

      <Card title="Badges status" subtitle="success, processing, error, default, warning" headerIcon="Status">
        <div class="flex flex-wrap gap-4 items-center">
          <AntBadgeWrap status="success"> <span>Sucesso</span> </AntBadgeWrap>
          <AntBadgeWrap status="processing"> <span>Processando</span> </AntBadgeWrap>
          <AntBadgeWrap status="error"> <span>Erro</span> </AntBadgeWrap>
          <AntBadgeWrap status="default"> <span>Padrão</span> </AntBadgeWrap>
          <AntBadgeWrap status="warning"> <span>Aviso</span> </AntBadgeWrap>
        </div>
      </Card>

      <Card title="Badges dot e offset" subtitle="Ponto e deslocamento" headerIcon="Dot">
        <div class="flex flex-wrap gap-6 items-center">
          <AntBadgeWrap dot><a-button>Notificações</a-button></AntBadgeWrap>
          <AntBadgeWrap :count="7" :offset="[10, 0]"><a-button>Offset</a-button></AntBadgeWrap>
          <AntBadgeWrap :count="7" color="#2db7f5"><a-button>Custom color</a-button></AntBadgeWrap>
        </div>
      </Card>
    </div>
  </div>
</template>

<script setup>
import SessionHeader from '@components/layout/SessionHeader.vue'
import Card from '@components/ui/Card.vue'
import { reactive } from 'vue'
import AntTagWrap from '@components/ui/AntTagWrap.vue'
import AntCheckableTag from '@components/ui/AntCheckableTag.vue'
import AntBadgeWrap from '@components/ui/AntBadgeWrap.vue'
import TagsBadgesPlayground from './TagsBadgesPlayground.vue'
const presets = ['pink','red','orange','green','cyan','blue','purple']
const topics = ['Movies','Books','Music','Sports','Tech','Health','Finance','Travel']
const checked = reactive(Object.fromEntries(topics.map(t => [t, false])))
</script>
