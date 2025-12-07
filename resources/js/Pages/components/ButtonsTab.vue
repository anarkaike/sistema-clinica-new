<template>
  <div>

        <SessionHeader title="Catálogo de Botões" subtitle="Variações e tipos de botões reutilizaveis do sistema" />
        <div class="max-h-[calc(100vh-350px)] overflow-y-auto space-y-3">
         
                
          <Card 
            title="Botões com Dropdown / Popover" 
            subtitle="Botões que permitem seleções de data, período de datas, horário, intervalido de horário, seletor de opções única e múltiplas"
            collapsible
          >
            <div class="flex flex-wrap items-center gap-3">
              <DatePickerButton v-model="date" />
              <PeriodPickerButton v-model="period2" />
              <TimePickerButton v-model:value="time" />
              <TimeRangePickerButton v-model:start="timeStart" v-model:end="timeEnd" @apply="applyTimeRange" />
              <SelectorButton label="Seleção Única" :types="types" :value="selectedType" @select="val => selectedType = val" />
              <SelectorButton label="Seleção Múltipla" :types="categories" :value="selectedCategories" multiple @select="val => selectedCategories = val" />
            </div>
          </Card>

          <Card 
            title="Aparência Default"
            subtitle="Estilos padrões para botões com funcionalidades específicas"
            collapsible
          >
            <div class="flex flex-wrap items-center gap-3">
              <CreateUpdateButton label="Cadastrar" />
              <CreateUpdateButton label="Atualizar" />
              <DeleteConfirmButton />
              <ViewButton />
              <ReportButton />
              <OpenCloseButton v-model:state="openState" />
              <PrimaryButton label="Primário" icon="Bolt" />
              <SecondaryButton label="Secundário" icon="X" />
              <GlobalButton label="Confirmar" icon="Check" />
              <GlobalButton label="Informação" icon="Info" />
              <GlobalButton label="Aviso" icon="AlertTriangle" />
            </div>

            <div class="flex flex-wrap items-center gap-3 mt-3">
              <CreateUpdateButton onlyicon label="Cadastrar" />
              <CreateUpdateButton onlyicon label="Atualizar" />
              <DeleteConfirmButton onlyicon />
              <ViewButton onlyicon />
              <ReportButton onlyicon />
              <OpenCloseButton onlyicon v-model:state="openState" />
              <PrimaryButton onlyicon label="Primário" icon="Bolt" />
              <SecondaryButton onlyicon label="Secundário" icon="X" />
              <GlobalButton onlyicon label="Confirmar" icon="Check" />
              <GlobalButton onlyicon label="Informação" icon="Info" />
              <GlobalButton onlyicon label="Aviso" icon="AlertTriangle" />
            </div>
          </Card>

          <Card 
            title="Aparência Solid"
            subtitle="Estilos sólidos para botões com funcionalidades específicas"
            collapsible
          >
            <div class="flex flex-wrap items-center gap-3">
              <CreateUpdateButton appearance="solid" label="Cadastrar" />
              <CreateUpdateButton appearance="solid" label="Atualizar" />
              <DeleteConfirmButton appearance="solid" />
              <ViewButton appearance="solid" />
              <ReportButton appearance="solid" />
              <OpenCloseButton appearance="solid" v-model:state="openState" />
              <PrimaryButton appearance="solid" label="Primário" icon="Bolt" />
              <SecondaryButton appearance="solid" label="Secundário" icon="X" />
              <GlobalButton appearance="solid" label="Confirmar" icon="Check" color="green" />
              <GlobalButton appearance="solid" label="Informação" icon="Info" color="sky" />
              <GlobalButton appearance="solid" label="Aviso" icon="AlertTriangle" color="amber" />
            </div>

            <div class="flex flex-wrap items-center gap-3 mt-3">
              <CreateUpdateButton onlyicon appearance="solid" label="Cadastrar" />
              <CreateUpdateButton onlyicon appearance="solid" label="Atualizar" />
              <DeleteConfirmButton onlyicon appearance="solid" />
              <ViewButton onlyicon appearance="solid" />
              <ReportButton onlyicon appearance="solid" />
              <OpenCloseButton onlyicon appearance="solid" v-model:state="openState" />
              <PrimaryButton onlyicon appearance="solid" label="Primário" icon="Bolt" />
              <SecondaryButton onlyicon appearance="solid" label="Secundário" icon="X" />
              <GlobalButton onlyicon appearance="solid" label="Confirmar" icon="Check" color="green" />
              <GlobalButton onlyicon appearance="solid" label="Informação" icon="Info" color="sky" />
              <GlobalButton onlyicon appearance="solid" label="Aviso" icon="AlertTriangle" color="amber" />
            </div>
          </Card>

          <Card 
            title="Aparência Outline"
            subtitle="Estilos contornos para botões com funcionalidades específicas"
            collapsible
          >
            <div class="flex flex-wrap items-center gap-3">
              <CreateUpdateButton appearance="outline" label="Cadastrar" />
              <CreateUpdateButton appearance="outline" label="Atualizar" />
              <DeleteConfirmButton appearance="outline" />
              <ViewButton appearance="outline" />
              <ReportButton appearance="outline" />
              <OpenCloseButton appearance="outline" v-model:state="openState" />
              <PrimaryButton appearance="outline" label="Primário" icon="Bolt" />
              <SecondaryButton appearance="outline" label="Secundário" icon="X" />
              <GlobalButton appearance="outline" label="Confirmar" icon="Check" color="green" />
              <GlobalButton appearance="outline" label="Informação" icon="Info" color="sky" />
              <GlobalButton appearance="outline" label="Aviso" icon="AlertTriangle" color="amber" />
            </div>

            <div class="flex flex-wrap items-center gap-3 mt-3">
              <CreateUpdateButton onlyicon appearance="outline" label="Cadastrar" />
              <CreateUpdateButton onlyicon appearance="outline" label="Atualizar" />
              <DeleteConfirmButton onlyicon appearance="outline" />
              <ViewButton onlyicon appearance="outline" />
              <ReportButton onlyicon appearance="outline" />
              <OpenCloseButton onlyicon appearance="outline" v-model:state="openState" />
              <PrimaryButton onlyicon appearance="outline" label="Primário" icon="Bolt" />
              <SecondaryButton onlyicon appearance="outline" label="Secundário" icon="X" />
              <GlobalButton onlyicon appearance="outline" label="Confirmar" icon="Check" color="green" />
              <GlobalButton onlyicon appearance="outline" label="Informação" icon="Info" color="sky" />
              <GlobalButton onlyicon appearance="outline" label="Aviso" icon="AlertTriangle" color="amber" />
            </div>
          </Card>

          <Card 
            title="Aparência Soft"
            subtitle="Estilos suaves para botões com funcionalidades específicas"
            collapsible
          >
            <div class="flex flex-wrap items-center gap-3">
              <CreateUpdateButton appearance="soft" label="Cadastrar" />
              <CreateUpdateButton appearance="soft" label="Atualizar" />
              <DeleteConfirmButton appearance="soft" />
              <ViewButton appearance="soft" />
              <ReportButton appearance="soft" />
              <OpenCloseButton appearance="soft" v-model:state="openState" />
              <PrimaryButton appearance="soft" label="Primário" icon="Bolt" />
              <SecondaryButton appearance="soft" label="Secundário" icon="X" />
              <GlobalButton appearance="soft" label="Confirmar" icon="Check" color="green" />
              <GlobalButton appearance="soft" label="Informação" icon="Info" color="sky" />
              <GlobalButton appearance="soft" label="Aviso" icon="AlertTriangle" color="amber" />
            </div>

            <div class="flex flex-wrap items-center gap-3 mt-3">
              <CreateUpdateButton onlyicon appearance="soft" label="Cadastrar" />
              <CreateUpdateButton onlyicon appearance="soft" label="Atualizar" />
              <DeleteConfirmButton onlyicon appearance="soft" />
              <ViewButton onlyicon appearance="soft" />
              <ReportButton onlyicon appearance="soft" />
              <OpenCloseButton onlyicon appearance="soft" v-model:state="openState" />
              <PrimaryButton onlyicon appearance="soft" label="Primário" icon="Bolt" />
              <SecondaryButton onlyicon appearance="soft" label="Secundário" icon="X" />
              <GlobalButton onlyicon appearance="soft" label="Confirmar" icon="Check" color="green" />
              <GlobalButton onlyicon appearance="soft" label="Informação" icon="Info" color="sky" />
              <GlobalButton onlyicon appearance="soft" label="Aviso" icon="AlertTriangle" color="amber" />
            </div>
          </Card>

          <Card 
            title="Aparência Ghost"
            subtitle="Estilos transparentes para botões com funcionalidades específicas"
            collapsible
          >
            <div class="flex flex-wrap items-center gap-3">
              <CreateUpdateButton appearance="ghost" label="Cadastrar" />
              <CreateUpdateButton appearance="ghost" label="Atualizar" />
              <DeleteConfirmButton appearance="ghost" />
              <ViewButton appearance="ghost" />
              <ReportButton appearance="ghost" />
              <OpenCloseButton appearance="ghost" v-model:state="openState" />
              <PrimaryButton appearance="ghost" label="Primário" icon="Bolt" />
              <SecondaryButton appearance="ghost" label="Secundário" icon="X" />
              <GlobalButton appearance="ghost" label="Confirmar" icon="Check" color="green" />
              <GlobalButton appearance="ghost" label="Informação" icon="Info" color="sky" />
              <GlobalButton appearance="ghost" label="Aviso" icon="AlertTriangle" color="amber" />
            </div>
            
            <div class="flex flex-wrap items-center gap-3">
              <CreateUpdateButton onlyicon appearance="ghost" label="Cadastrar" />
              <CreateUpdateButton onlyicon appearance="ghost" label="Atualizar" />
              <DeleteConfirmButton onlyicon appearance="ghost" />
              <ViewButton onlyicon appearance="ghost" />
              <ReportButton onlyicon appearance="ghost" />
              <OpenCloseButton onlyicon appearance="ghost" v-model:state="openState" />
              <PrimaryButton onlyicon appearance="ghost" label="Primário" icon="Bolt" />
              <SecondaryButton onlyicon appearance="ghost" label="Secundário" icon="X" />
              <GlobalButton onlyicon appearance="ghost" label="Confirmar" icon="Check" color="green" />
              <GlobalButton onlyicon appearance="ghost" label="Informação" icon="Info" color="sky" />
              <GlobalButton onlyicon appearance="ghost" label="Aviso" icon="AlertTriangle" color="amber" />
            </div>
          </Card>

          <Card 
            title="Paleta de Cores (Solid)"
            subtitle="Estilos sólidos para botões com funcionalidades específicas"
            collapsible
          >
            <div class="flex flex-wrap items-center gap-3">
              <GlobalButton appearance="solid" label="green" icon="Bolt" color="green" />
              <GlobalButton appearance="solid" label="amber" icon="Bolt" color="amber" />
              <GlobalButton appearance="solid" label="orange" icon="Bolt" color="orange" />
              <GlobalButton appearance="solid" label="red" icon="Bolt" color="red" />
              <GlobalButton appearance="solid" label="black" icon="Bolt" color="black" />
              <GlobalButton appearance="solid" label="gray" icon="Bolt" color="gray" />
              <GlobalButton appearance="solid" label="violet" icon="Bolt" color="violet" />
              <GlobalButton appearance="solid" label="pink" icon="Bolt" color="pink" />
              <GlobalButton appearance="solid" label="neutral" icon="Bolt" color="neutral" />
              <GlobalButton appearance="solid" label="yellow" icon="Bolt" color="yellow" />
              <GlobalButton appearance="solid" label="lime" icon="Bolt" color="lime" />
              <GlobalButton appearance="solid" label="emerald" icon="Bolt" color="emerald" />
              <GlobalButton appearance="solid" label="teal" icon="Bolt" color="teal" />
              <GlobalButton appearance="solid" label="cyan" icon="Bolt" color="cyan" />
              <GlobalButton appearance="solid" label="sky" icon="Bolt" color="sky" />
              <GlobalButton appearance="solid" label="indigo" icon="Bolt" color="indigo" />
              <GlobalButton appearance="solid" label="blue" icon="Bolt" color="blue" />
              <GlobalButton appearance="solid" label="fuchsia" icon="Bolt" color="fuchsia" />
              <GlobalButton appearance="solid" label="rose" icon="Bolt" color="rose" />
              <GlobalButton appearance="solid" label="slate" icon="Bolt" color="slate" />
              <GlobalButton appearance="solid" label="zinc" icon="Bolt" color="zinc" />
              <GlobalButton appearance="solid" label="stone" icon="Bolt" color="stone" />
            </div>

            <div class="flex flex-wrap items-center gap-3 mt-3">
              <GlobalButton onlyicon appearance="solid" icon="Bolt" color="green" />
              <GlobalButton onlyicon appearance="solid" icon="Bolt" color="amber" />
              <GlobalButton onlyicon appearance="solid" icon="Bolt" color="orange" />
              <GlobalButton onlyicon appearance="solid" icon="Bolt" color="red" />
              <GlobalButton onlyicon appearance="solid" icon="Bolt" color="black" />
              <GlobalButton onlyicon appearance="solid" icon="Bolt" color="gray" />
              <GlobalButton onlyicon appearance="solid" icon="Bolt" color="violet" />
              <GlobalButton onlyicon appearance="solid" icon="Bolt" color="pink" />
              <GlobalButton onlyicon appearance="solid" icon="Bolt" color="neutral" />
              <GlobalButton onlyicon appearance="solid" icon="Bolt" color="yellow" />
              <GlobalButton onlyicon appearance="solid" icon="Bolt" color="lime" />
              <GlobalButton onlyicon appearance="solid" icon="Bolt" color="emerald" />
              <GlobalButton onlyicon appearance="solid" icon="Bolt" color="teal" />
              <GlobalButton onlyicon appearance="solid" icon="Bolt" color="cyan" />
              <GlobalButton onlyicon appearance="solid" icon="Bolt" color="sky" />
              <GlobalButton onlyicon appearance="solid" icon="Bolt" color="indigo" />
              <GlobalButton onlyicon appearance="solid" icon="Bolt" color="blue" />
              <GlobalButton onlyicon appearance="solid" icon="Bolt" color="fuchsia" />
              <GlobalButton onlyicon appearance="solid" icon="Bolt" color="rose" />
              <GlobalButton onlyicon appearance="solid" icon="Bolt" color="slate" />
              <GlobalButton onlyicon appearance="solid" icon="Bolt" color="zinc" />
              <GlobalButton onlyicon appearance="solid" icon="Bolt" color="stone" />
            </div>
          </Card>

        </div>

  </div>
</template>

<script setup>
import Card from '@components/ui/Card.vue'
import CreateUpdateButton from '@components/ui/buttons/CreateUpdateButton.vue'
import ViewButton from '@components/ui/buttons/ViewButton.vue'
import OpenCloseButton from '@components/ui/buttons/OpenCloseButton.vue'
import DeleteConfirmButton from '@components/ui/buttons/DeleteConfirmButton.vue'
import DatePickerButton from '@components/ui/buttons/DatePickerButton.vue'
import PeriodPickerButton from '@components/ui/buttons/PeriodPickerButton.vue'
import ReportButton from '@components/ui/buttons/ReportButton.vue'
import TimePickerButton from '@components/ui/buttons/TimePickerButton.vue'
import TimeRangePickerButton from '@components/ui/buttons/TimeRangePickerButton.vue'
import SelectorButton from '@components/ui/buttons/SelectorButton.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import PrimaryButton from '@components/ui/buttons/PrimaryButton.vue'
import SecondaryButton from '@components/ui/buttons/SecondaryButton.vue'
import SessionHeader from '@components/layout/SessionHeader.vue'
import { ref } from 'vue'

const period2 = ref({ start: null, end: null, key: 'custom' })
const time = ref('')
const date = ref('')
const timeStart = ref('')
const timeEnd = ref('')
const selectedType = ref(null)
const types = [ { label: 'Consulta', value: 'consulta' }, { label: 'Procedimento', value: 'procedimento' } ]
const categories = [
  { label: 'Promoções', value: 'promo' },
  { label: 'Novidades', value: 'news' },
  { label: 'Estéticos', value: 'esthetic' },
  { label: 'Cirúrgicos', value: 'surgery' },
  { label: 'Dermatológicos', value: 'derm' },
]
const selectedCategories = ref([])
const openState = ref('closed')
function onDelete(){}
function applyTimeRange(){}
</script>
