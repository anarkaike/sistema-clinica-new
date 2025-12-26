<template>
    <div class="w-full mb-2">
        <div class="flex flex-wrap items-center justify-between gap-5 px-3 pb-2">
            <div class="inline-flex flex items-center gap-5">
                <Icon name="User" class="w-4 h-4 text-neutral-600" />
                <span class="flex flex-col md:flex-row gap-x-1">
                    <span class="text-xs text-neutral-400">ID</span>
                    <span class="text-xs text-neutral-900">{{ auth.user?.id || '-' }}</span>
                </span>
                <span class="flex flex-col md:flex-row gap-x-1">
                    <span class="text-xs text-neutral-400 font-bold">{{ t('entities.user.name.label') }}:</span>
                    <span class="text-xs text-neutral-900 font-bold">{{ auth.user?.name || '-' }}</span>
                </span>
                <span class="flex flex-col md:flex-row gap-x-1">
                    <span class="text-xs text-neutral-500">{{ t('entities.user.email.label') }}:</span>
                    <span class="text-xs text-neutral-900">{{ auth.user?.email || '-' }}</span>
                </span>
            </div>
            <div class="inline-flex items-center gap-5">
                <Icon name="Building" class="w-4 h-4 text-neutral-600" />
                <span class="flex flex-col md:flex-row gap-x-1">
                    <span class="text-xs text-neutral-400">ID</span>
                    <span class="text-xs text-neutral-900">{{ businessId }}</span>
                </span>
                <span class="flex flex-col md:flex-row gap-x-1">
                    <span class="text-xs text-neutral-500">{{ t('entities.business.name.label') }}:</span>
                    <span class="text-xs text-neutral-900 font-bold">{{ (business?.value?.name || auth.business?.name) || '-' }}</span>
                </span>
            </div>
            <div class="inline-flex items-center gap-5">
                <Icon name="Store" class="w-4 h-4 text-neutral-600" />
                <span class="flex flex-col md:flex-row gap-x-1">
                    <span class="text-xs text-neutral-400">ID</span>
                    <span class="text-xs text-neutral-900">{{ selectedBusinessUnitId || (auth.businessUnit?.business_unit_id || '-') }}</span>
                </span>
                <span class="flex flex-col md:flex-row gap-x-1">
                    <span class="text-xs text-neutral-500">{{ t('business_units.title') }}:</span>
                    <span class="text-xs text-neutral-900 font-bold">{{ selectedBusinessUnit?.name || '-' }}</span>
                </span>
                <span class="flex flex-col md:flex-row gap-x-1">
                    <DollarOutlined class="w-4 h-4 !text-neutral-500 -mt-[0.5px]" />
                    <span class="text-xs text-neutral-500">{{$t('Commons.text.plano_ativo')}}</span>
                    <span class="text-xs text-neutral-900 font-bold">{{$t('NewPages.Settings.SettingsPage.text.periodo_de_teste')}}</span>
                </span>
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue';
import { useAuth } from '@/modules/auth/useAuth';
import { useI18n } from 'vue-i18n';
import { DollarOutlined } from '@ant-design/icons-vue';
import Icon from '@/Components/Icon.vue';

const { t } = useI18n();
const auth = useAuth();

const businessId = computed(() => auth.business?.business_id || '-');
const selectedBusinessUnitId = computed(() => auth.businessUnit?.business_unit_id || '-');
const selectedBusinessUnit = computed(() => auth.businessUnit || null);
const business = computed(() => auth.business || null);

</script>

