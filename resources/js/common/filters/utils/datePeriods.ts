import dayjs from 'dayjs'
import isoWeek from 'dayjs/plugin/isoWeek'

// Estende dayjs com plugin isoWeek para cálculos de semana
dayjs.extend(isoWeek)

export interface DatePeriod {
  key: string
  startDate: string // YYYY-MM-DD
  endDate: string // YYYY-MM-DD
}

/**
 * Gera todos os períodos pré-definidos de datas
 * Retorna períodos calculados dinamicamente baseados na data atual
 */
export function getPredefinedDatePeriods(): DatePeriod[] {
  const today = dayjs()
  const yesterday = today.subtract(1, 'day')
  const dayBeforeYesterday = today.subtract(2, 'day')

  return [
    // Hoje
    {
      key: 'today',
      startDate: today.startOf('day').format('YYYY-MM-DD'),
      endDate: today.endOf('day').format('YYYY-MM-DD'),
    },
    // Ontem
    {
      key: 'yesterday',
      startDate: yesterday.startOf('day').format('YYYY-MM-DD'),
      endDate: yesterday.endOf('day').format('YYYY-MM-DD'),
    },
    // Antes de Ontem
    {
      key: 'dayBeforeYesterday',
      startDate: dayBeforeYesterday.startOf('day').format('YYYY-MM-DD'),
      endDate: dayBeforeYesterday.endOf('day').format('YYYY-MM-DD'),
    },
    // Esta Semana (segunda a domingo)
    {
      key: 'thisWeek',
      startDate: today.startOf('isoWeek').format('YYYY-MM-DD'),
      endDate: today.endOf('isoWeek').format('YYYY-MM-DD'),
    },
    // Semana Passada
    {
      key: 'lastWeek',
      startDate: today.subtract(1, 'week').startOf('isoWeek').format('YYYY-MM-DD'),
      endDate: today.subtract(1, 'week').endOf('isoWeek').format('YYYY-MM-DD'),
    },
    // Semana Retrasada
    {
      key: 'twoWeeksAgo',
      startDate: today.subtract(2, 'week').startOf('isoWeek').format('YYYY-MM-DD'),
      endDate: today.subtract(2, 'week').endOf('isoWeek').format('YYYY-MM-DD'),
    },
    // Este Mês
    {
      key: 'thisMonth',
      startDate: today.startOf('month').format('YYYY-MM-DD'),
      endDate: today.endOf('month').format('YYYY-MM-DD'),
    },
    // Mês Passado
    {
      key: 'lastMonth',
      startDate: today.subtract(1, 'month').startOf('month').format('YYYY-MM-DD'),
      endDate: today.subtract(1, 'month').endOf('month').format('YYYY-MM-DD'),
    },
    // Mês Retrasado
    {
      key: 'twoMonthsAgo',
      startDate: today.subtract(2, 'month').startOf('month').format('YYYY-MM-DD'),
      endDate: today.subtract(2, 'month').endOf('month').format('YYYY-MM-DD'),
    },
    // Este Ano
    {
      key: 'thisYear',
      startDate: today.startOf('year').format('YYYY-MM-DD'),
      endDate: today.endOf('year').format('YYYY-MM-DD'),
    },
    // Últimos 3 dias
    {
      key: 'last3Days',
      startDate: today.subtract(2, 'day').startOf('day').format('YYYY-MM-DD'),
      endDate: today.endOf('day').format('YYYY-MM-DD'),
    },
    // Últimos 5 dias
    {
      key: 'last5Days',
      startDate: today.subtract(4, 'day').startOf('day').format('YYYY-MM-DD'),
      endDate: today.endOf('day').format('YYYY-MM-DD'),
    },
    // Últimos 7 dias
    {
      key: 'last7Days',
      startDate: today.subtract(6, 'day').startOf('day').format('YYYY-MM-DD'),
      endDate: today.endOf('day').format('YYYY-MM-DD'),
    },
    // Últimos 15 dias
    {
      key: 'last15Days',
      startDate: today.subtract(14, 'day').startOf('day').format('YYYY-MM-DD'),
      endDate: today.endOf('day').format('YYYY-MM-DD'),
    },
    // Últimos 30 dias
    {
      key: 'last30Days',
      startDate: today.subtract(29, 'day').startOf('day').format('YYYY-MM-DD'),
      endDate: today.endOf('day').format('YYYY-MM-DD'),
    },
    // Últimos 60 dias
    {
      key: 'last60Days',
      startDate: today.subtract(59, 'day').startOf('day').format('YYYY-MM-DD'),
      endDate: today.endOf('day').format('YYYY-MM-DD'),
    },
    // Últimos 90 dias
    {
      key: 'last90Days',
      startDate: today.subtract(89, 'day').startOf('day').format('YYYY-MM-DD'),
      endDate: today.endOf('day').format('YYYY-MM-DD'),
    },
  ]
}

