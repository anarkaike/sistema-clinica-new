import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createTestingPinia } from '@pinia/testing'
import { createI18n } from 'vue-i18n'
import UserWorkingHoursContent from '../forms/UserWorkingHoursContent.vue'
import dayjs from 'dayjs'

// Mock useWorkSchedulesQuery using hoisted variables
const { schedulesDataMock } = vi.hoisted(() => ({
    schedulesDataMock: { value: [] }
}))

vi.mock('../../data/useWorkSchedules', () => ({
    useWorkSchedulesQuery: vi.fn().mockReturnValue({
        data: schedulesDataMock,
        isLoading: { value: false }
    })
}))

// Mock components
vi.mock('@/components/forms/FieldInput.vue', () => ({
    default: {
        name: 'FieldInput',
        template: '<div class="mock-field-input"><input :value="value" @input="$emit(\'update:value\', $event.target.value)" /></div>',
        props: ['value', 'type', 'label']
    }
}))

vi.mock('@/components/ui/buttons/GlobalButton.vue', () => ({
    default: {
        name: 'GlobalButton',
        template: '<button class="mock-global-button"><slot /></button>'
    }
}))

describe('UserWorkingHoursContent.vue', () => {
    const i18n = createI18n({
        legacy: false,
        locale: 'pt-BR',
        messages: {
            'pt-BR': {
                'users.workingHours.enableLabel': 'Habilitar Horários de Trabalho',
                'users.workingHours.disabledMessage': 'Os horários de trabalho estão desabilitados.',
                'common.days.monday': 'Segunda',
                'common.days.tuesday': 'Terça',
                'common.days.wednesday': 'Quarta',
                'common.days.thursday': 'Quinta',
                'common.days.friday': 'Sexta',
                'common.days.saturday': 'Sábado',
                'common.days.sunday': 'Domingo',
            }
        }
    })

    const createWrapper = (props = {}) => {
        return mount(UserWorkingHoursContent, {
            props: {
                modelValue: { id: 1, ...props },
                ...props
            },
            global: {
                plugins: [
                    createTestingPinia({ createSpy: vi.fn }),
                    i18n
                ],
                stubs: {
                    'GlobalButton': true,
                    'FieldInput': true
                }
            }
        })
    }

    beforeEach(() => {
        schedulesDataMock.value = []
    })

    it('deve desabilitar horários por padrão se work_schedules estiver vazio e API retornar vazio', async () => {
        schedulesDataMock.value = []
        const wrapper = createWrapper({ work_schedules: [] })

        await wrapper.vm.$nextTick()
        await new Promise(resolve => setTimeout(resolve, 100))

        expect(wrapper.vm.enabled).toBe(false)
    })

    it('deve habilitar horários se work_schedules contiver dados do modelValue', async () => {
        const schedules = [
            { day_of_week: 1, start_time: '08:00', end_time: '12:00', period_type: 'period_1' }
        ]
        const wrapper = createWrapper({ work_schedules: schedules })

        await wrapper.vm.$nextTick()
        await new Promise(resolve => setTimeout(resolve, 100))

        expect(wrapper.vm.enabled).toBe(true)
        expect(wrapper.vm.daysOfWeek.find(d => d.value === 1).active).toBe(true)
    })

    it('deve emitir mudanças no modelValue quando alterado', async () => {
        const wrapper = createWrapper({ work_schedules: [] })
        await wrapper.vm.$nextTick()
        await new Promise(resolve => setTimeout(resolve, 100))

        // Habilitar
        wrapper.vm.enabled = true
        await wrapper.vm.$nextTick()

        // Esperar o watch do toApiFormat disparar
        await new Promise(resolve => setTimeout(resolve, 200))

        expect(wrapper.emitted('update:modelValue')).toBeTruthy()
        const lastEmit = wrapper.emitted('update:modelValue').pop()[0]
        expect(lastEmit.work_schedules.length).toBeGreaterThan(0)
    })

    it('deve remover os horários do payload e limpar dados internos quando um dia é desativado via toggleDay', async () => {
        const schedules = [
            { day_of_week: 1, start_time: '09:00', end_time: '12:00', period_type: 'period_1' }
        ]
        const wrapper = createWrapper({ work_schedules: schedules })

        await wrapper.vm.$nextTick()
        await new Promise(resolve => setTimeout(resolve, 100))

        // Verifica estado inicial
        const monday = wrapper.vm.daysOfWeek.find(d => d.value === 1)
        expect(monday.active).toBe(true)
        expect(monday.intervals.length).toBeGreaterThan(0)

        // Simular o comportamento do toggleDay
        monday.active = false
        wrapper.vm.toggleDay(monday)

        // Aguardar watch disparar
        await wrapper.vm.$nextTick()
        await new Promise(resolve => setTimeout(resolve, 200))

        // Verificar que os dados internos foram limpos
        expect(monday.intervals.length).toBe(0)

        // Verificar último emit
        const lastEmit = wrapper.emitted('update:modelValue').pop()[0]
        const mondaySchedules = lastEmit.work_schedules.filter(s => s.day_of_week === 1)

        expect(mondaySchedules.length).toBe(0)
    })
})
