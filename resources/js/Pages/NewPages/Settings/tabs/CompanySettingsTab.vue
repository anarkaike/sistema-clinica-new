<template>
  <div v-bind="$attrs" class="grid grid-cols-1 lg:grid-cols-2 gap-4">
    <Card :title="t('settings.clinicInfo')" class="!w-full">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <FormField
            id="unitName"
            :label="t('settings.unitName')"
            type="text"
            icon-left="Building2"
            v-model:value="unitName"
          />
        </div>
        <div>
          <FormField
            id="unitEmail"
            :label="t('settings.contactEmail')"
            type="text"
            icon-left="Mail"
            v-model:value="unitEmail"
          />
        </div>
        <div>
          <FormField
            id="unitPhone"
            :label="t('settings.phone')"
            type="text"
            icon-left="Phone"
            v-model:value="unitPhone"
            maxlength="19"
            :only-numbers="true"
          />
        </div>
        <div>
          <FormField
            id="unitTimezone"
            :label="t('settings.timezone')"
            type="select"
            icon-left="Clock"
            v-model:value="unitTimezone"
            :options="[{ label: t('settings.timezones.sao_paulo_utc3'), value: 'America/Sao_Paulo' }]"
          />
        </div>
        <div class="md:col-span-2">
          <FormField
            id="unitAddress"
            :label="t('settings.address')"
            type="textarea"
            icon-left="MapPin"
            v-model:value="unitAddress"
            :rows="3"
          />
        </div>
        <div class="md:col-span-2 text-right">
            <CreateUpdateButton :loading="props.saving" :disabled="props.saving" @click="saveAll" />
        </div>
      </div>
    </Card>
    <Card :title="t('settings.openingHours')" class="!w-full">
      <div class="flex items-center gap-2 mb-2">
        <button class="h-8 px-3 rounded-md bg-neutral-100 text-sm" @click="replicateSchedule(days[0], workSchedules[days[0]][0])">{{ t('settings.repeatHours') }}</button>
      </div>
      <div class="grid grid-cols-1 gap-2">
        <div v-for="d in days" :key="d" class="rounded-md border border-neutral-200 p-3 flex items-center gap-5">
          <div class="text-sm capitalize flex items-center gap-3 p-2">
            <ToggleSwitch size="small" v-model="opened[d]" />
            {{ t(`settings.days.${d}`) }}
          </div>
          <div v-if="opened[d]">
            <div class="flex flex-wrap gap-2 items-center">
              <!-- Badges de horários existentes -->
              <span
                v-for="(schedule, index) in workSchedules[d] || []"
                :key="index"
                class="inline-flex items-center gap-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-md relative"
              >
                <!-- Modo de visualização -->
                <template v-if="!editingMode[d]?.[index]">
                  {{ schedule.start }} - {{ schedule.end }}
                  <button
                    @click="enterEditMode(d, index)"
                    class="text-blue-600 hover:text-blue-800"
                    :title="t('common.edit')"
                  >
                    <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                    </svg>
                  </button>
                  <div class="relative">
                    <button
                      @click="replicateSchedule(d, schedule)"
                      class="text-purple-600 hover:text-purple-800"
                      :title="t('settings.replicateSchedule')"
                    >
                      <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2"></path>
                      </svg>
                    </button>
                    <button
                      @click="confirmDelete(d, index)"
                      class="text-red-600 hover:text-red-800"
                      :title="t('common.delete')"
                    >
                      <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                      </svg>
                    </button>

                    <!-- Popover de confirmação de exclusão posicionado acima -->
                    <div v-if="deleteConfirm[d]?.[index]" class="absolute z-50 bottom-full left-1/2 transform -translate-x-1/2 mb-2">
                      <GlobalButton
                        :confirm="true"
                        :confirm-text="t('NewPages.Settings.Tabs.CompanySettingsTab.confirmDeletePeriod', { start: workSchedules[d][index].start, end: workSchedules[d][index].end })"
                        @confirm="executeDelete(d, index)"
                        @click="cancelDelete(d, index)"
                        class="shadow-lg border border-gray-200"
                      />
                    </div>
                  </div>
                </template>

                <!-- Modo de edição -->
                <template v-else>
                  <TimeRangePickerButton
                    :start="editingSchedule[d]?.start || ''"
                    :end="editingSchedule[d]?.end || ''"
                    @update:start="updateScheduleStart(d, $event)"
                    @update:end="updateScheduleEnd(d, $event)"
                    @apply="saveEditedSchedule(d, index)"
                    @clear="exitEditMode(d, index)"
                    :popover="true"
                    :sticky-popover="true"
                    
                    :data-day="d"
                  />
                </template>
              </span>

              <!-- Componente global para adicionar novo período (apenas se não houver períodos em edição) -->
              <TimeRangePickerButton
                v-if="!hasEditingPeriod(d)"
                :start="editingSchedule[d]?.start || ''"
                :end="editingSchedule[d]?.end || ''"
                @update:start="updateScheduleStart(d, $event)"
                @update:end="updateScheduleEnd(d, $event)"
                @apply="saveSchedule(d)"
                @clear="clearEditingSchedule(d)"
                :popover="true"
                :sticky-popover="true"
                
                :data-day="d"
              />
            </div>
          </div>
        </div>
      </div>
    </Card>
  </div>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue'
import Card from '@components/ui/Card.vue'
import ToggleSwitch from '@components/ui/ToggleSwitch.vue'
import TimeField from '@components/ui/TimeField.vue'
import TimeRangePickerButton from '@components/ui/buttons/TimeRangePickerButton.vue'
import CreateUpdateButton from '@buttons/CreateUpdateButton.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import FormField from '@components/forms/FormField.vue'
import { useI18n } from 'vue-i18n'
import * as notifyI18n from '@components/ui/notify-i18n'
import { putJSON } from '@services/http'
const { t } = useI18n()
import { computed } from 'vue'
import { useBusinessUnitsPage } from '@modules/business_units/composables/useBusinessUnitsPage'

const props = defineProps({
  businessUnit: { type: Object, default: () => null },
  loading: { type: Boolean, default: false },
  saving: { type: Boolean, default: false },
})

const businessId = computed(() => props.businessUnit?.id || props.businessUnit?.business_unit_id)
const { unitName, unitEmail, unitPhone, unitTimezone, unitAddress, unitCurrency, days, opened, workSchedules, editingMode, editingSchedule, deleteConfirm, maskPhone, enterEditMode, exitEditMode, saveEditedSchedule, confirmDelete, executeDelete, cancelDelete, updateScheduleStart, updateScheduleEnd, saveSchedule, clearEditingSchedule, replicateSchedule, saveAll, hasEditingPeriod } = useBusinessUnitsPage(businessId)

const emit = defineEmits(['save'])

defineExpose({ saveAll })
</script>
