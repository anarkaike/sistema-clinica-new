/**
 * Sistema de Humanização de Datas
 *
 * Este sistema permite humanizar datas de forma extensível e fácil de manter.
 *
 * @example
 * ```ts
 * const humanized = humanizeDate(new Date('2025-12-22T10:30:00'))
 * // Retorna: "Há 2 horas"
 * ```
 *
 * Para adicionar novas regras, edite o array `humanizationRules` abaixo.
 * As regras são avaliadas em ordem, então coloque as mais específicas primeiro.
 */

export interface HumanizationRule {
  /**
   * Nome descritivo da regra (para debug/documentação)
   */
  name: string

  /**
   * Função que verifica se esta regra deve ser aplicada
   * @param diffMs - Diferença em milissegundos entre a data e agora
   * @param date - Data original
   * @param now - Data atual
   * @returns true se esta regra deve ser aplicada
   */
  matches: (diffMs: number, date: Date, now: Date) => boolean

  /**
   * Função que retorna o texto humanizado
   * @param diffMs - Diferença em milissegundos entre a data e agora
   * @param date - Data original
   * @param now - Data atual
   * @returns Texto humanizado
   */
  format: (diffMs: number, date: Date, now: Date) => string
}

/**
 * Regras de humanização de datas
 *
 * IMPORTANTE: Ordene as regras da mais específica para a mais genérica.
 * A primeira regra que corresponder será usada.
 */
const humanizationRules: HumanizationRule[] = [
  // Regras para minutos
  {
    name: 'Agora mesmo',
    matches: (diffMs) => Math.abs(diffMs) < 60 * 1000, // Menos de 1 minuto
    format: () => 'Agora mesmo',
  },
  {
    name: 'Há um minuto',
    matches: (diffMs) => {
      const minutes = Math.floor(Math.abs(diffMs) / (60 * 1000))
      return minutes === 1
    },
    format: () => 'Há um minuto',
  },
  {
    name: 'Há poucos minutos (2-3)',
    matches: (diffMs) => {
      const minutes = Math.floor(Math.abs(diffMs) / (60 * 1000))
      return minutes >= 2 && minutes <= 3
    },
    format: (diffMs) => {
      const minutes = Math.floor(Math.abs(diffMs) / (60 * 1000))
      const minutesText = minutes === 2 ? 'dois' : 'três'
      return `Há ${minutesText} minutos`
    },
  },
  {
    name: 'Há alguns minutos (4-59)',
    matches: (diffMs) => {
      const minutes = Math.floor(Math.abs(diffMs) / (60 * 1000))
      return minutes >= 4 && minutes < 60
    },
    format: (diffMs) => {
      const minutes = Math.floor(Math.abs(diffMs) / (60 * 1000))
      return `Há ${minutes} minutos`
    },
  },

  // Regras para horas
  {
    name: 'Há meia hora',
    matches: (diffMs) => {
      const minutes = Math.floor(Math.abs(diffMs) / (60 * 1000))
      return minutes >= 30 && minutes < 60
    },
    format: () => 'Há meia hora',
  },
  {
    name: 'Há uma hora',
    matches: (diffMs) => {
      const hours = Math.floor(Math.abs(diffMs) / (60 * 60 * 1000))
      return hours === 1
    },
    format: () => 'Há 1 hora',
  },
  {
    name: 'Há algumas horas (2-11)',
    matches: (diffMs) => {
      const hours = Math.floor(Math.abs(diffMs) / (60 * 60 * 1000))
      return hours >= 2 && hours < 12
    },
    format: (diffMs) => {
      const hours = Math.floor(Math.abs(diffMs) / (60 * 60 * 1000))
      return `Há ${hours} horas`
    },
  },

  // Regras para períodos do dia
  {
    name: 'Hoje de manhã',
    matches: (diffMs, date, now) => {
      const isToday = date.toDateString() === now.toDateString()
      const hour = date.getHours()
      return isToday && hour >= 6 && hour < 12
    },
    format: () => 'De manhã',
  },
  {
    name: 'Hoje à tarde',
    matches: (diffMs, date, now) => {
      const isToday = date.toDateString() === now.toDateString()
      const hour = date.getHours()
      return isToday && hour >= 12 && hour < 18
    },
    format: () => 'À tarde',
  },
  {
    name: 'Hoje à noite',
    matches: (diffMs, date, now) => {
      const isToday = date.toDateString() === now.toDateString()
      const hour = date.getHours()
      return isToday && hour >= 18 && hour < 24
    },
    format: () => 'À noite',
  },
  {
    name: 'Hoje de madrugada',
    matches: (diffMs, date, now) => {
      const isToday = date.toDateString() === now.toDateString()
      const hour = date.getHours()
      return isToday && (hour >= 0 && hour < 6)
    },
    format: () => 'De madrugada',
  },

  // Regras para dias anteriores
  {
    name: 'Ontem',
    matches: (diffMs, date, now) => {
      const yesterday = new Date(now)
      yesterday.setDate(yesterday.getDate() - 1)
      return date.toDateString() === yesterday.toDateString()
    },
    format: (diffMs, date) => {
      const hour = date.getHours()
      if (hour >= 6 && hour < 12) return 'Ontem de manhã'
      if (hour >= 12 && hour < 18) return 'Ontem à tarde'
      if (hour >= 18) return 'Ontem à noite'
      return 'Ontem de madrugada'
    },
  },

  // Regras para semana atual
  {
    name: 'Esta semana - segunda',
    matches: (diffMs, date, now) => {
      const weekStart = new Date(now)
      weekStart.setDate(now.getDate() - now.getDay() + 1) // Segunda-feira
      weekStart.setHours(0, 0, 0, 0)
      return date >= weekStart && date < now && date.getDay() === 1
    },
    format: () => 'Segunda-feira',
  },
  {
    name: 'Esta semana - terça',
    matches: (diffMs, date, now) => {
      const weekStart = new Date(now)
      weekStart.setDate(now.getDate() - now.getDay() + 1)
      weekStart.setHours(0, 0, 0, 0)
      return date >= weekStart && date < now && date.getDay() === 2
    },
    format: () => 'Na terça-feira',
  },
  {
    name: 'Esta semana - outros dias',
    matches: (diffMs, date, now) => {
      const weekStart = new Date(now)
      weekStart.setDate(now.getDate() - now.getDay() + 1)
      weekStart.setHours(0, 0, 0, 0)
      const daysOfWeek = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']
      return date >= weekStart && date < now && date.getDay() !== 0 && date.getDay() !== 6
    },
    format: (diffMs, date) => {
      const daysOfWeek = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']
      const dayName = daysOfWeek[date.getDay()]
      return `Na ${dayName}-feira`
    },
  },

  // Regras para semana passada
  {
    name: 'Semana passada - segunda',
    matches: (diffMs, date, now) => {
      const lastWeekStart = new Date(now)
      lastWeekStart.setDate(now.getDate() - now.getDay() - 6) // Segunda da semana passada
      lastWeekStart.setHours(0, 0, 0, 0)
      const lastWeekEnd = new Date(lastWeekStart)
      lastWeekEnd.setDate(lastWeekStart.getDate() + 7)
      return date >= lastWeekStart && date < lastWeekEnd && date.getDay() === 1
    },
    format: () => 'Semana passada na segunda',
  },
  {
    name: 'Semana passada - terça',
    matches: (diffMs, date, now) => {
      const lastWeekStart = new Date(now)
      lastWeekStart.setDate(now.getDate() - now.getDay() - 6)
      lastWeekStart.setHours(0, 0, 0, 0)
      const lastWeekEnd = new Date(lastWeekStart)
      lastWeekEnd.setDate(lastWeekStart.getDate() + 7)
      return date >= lastWeekStart && date < lastWeekEnd && date.getDay() === 2
    },
    format: () => 'Na última terça',
  },
  {
    name: 'Semana passada - outros dias',
    matches: (diffMs, date, now) => {
      const lastWeekStart = new Date(now)
      lastWeekStart.setDate(now.getDate() - now.getDay() - 6)
      lastWeekStart.setHours(0, 0, 0, 0)
      const lastWeekEnd = new Date(lastWeekStart)
      lastWeekEnd.setDate(lastWeekStart.getDate() + 7)
      return date >= lastWeekStart && date < lastWeekEnd
    },
    format: (diffMs, date) => {
      const daysOfWeek = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']
      const dayName = daysOfWeek[date.getDay()]
      return `Semana passada na ${dayName}-feira`
    },
  },

  // Regras para mês atual
  {
    name: 'Início do mês atual',
    matches: (diffMs, date, now) => {
      const isSameMonth = date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
      const day = date.getDate()
      return isSameMonth && day <= 7
    },
    format: () => 'Início do mês',
  },
  {
    name: 'Meio do mês atual',
    matches: (diffMs, date, now) => {
      const isSameMonth = date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
      const day = date.getDate()
      return isSameMonth && day > 7 && day <= 15
    },
    format: () => 'Meio do mês',
  },
  {
    name: 'Mês atual',
    matches: (diffMs, date, now) => {
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
    },
    format: (diffMs, date) => {
      const day = date.getDate()
      return `Dia ${day} deste mês`
    },
  },

  // Regras para mês passado
  {
    name: 'Início do mês passado',
    matches: (diffMs, date, now) => {
      const lastMonth = new Date(now)
      lastMonth.setMonth(now.getMonth() - 1)
      const isLastMonth = date.getMonth() === lastMonth.getMonth() && date.getFullYear() === lastMonth.getFullYear()
      const day = date.getDate()
      return isLastMonth && day <= 7
    },
    format: () => 'Início do mês passado',
  },
  {
    name: 'Mês passado',
    matches: (diffMs, date, now) => {
      const lastMonth = new Date(now)
      lastMonth.setMonth(now.getMonth() - 1)
      return date.getMonth() === lastMonth.getMonth() && date.getFullYear() === lastMonth.getFullYear()
    },
    format: () => 'Mês passado',
  },

  // Fallback: data formatada
  {
    name: 'Fallback - data formatada',
    matches: () => true, // Sempre corresponde (deve ser a última regra)
    format: (diffMs, date) => {
      const day = date.getDate().toString().padStart(2, '0')
      const month = (date.getMonth() + 1).toString().padStart(2, '0')
      const year = date.getFullYear()
      const hours = date.getHours().toString().padStart(2, '0')
      const minutes = date.getMinutes().toString().padStart(2, '0')
      return `${day}/${month}/${year} às ${hours}:${minutes}`
    },
  },
]

/**
 * Humaniza uma data retornando uma string amigável
 *
 * @param date - Data a ser humanizada (pode ser string, Date ou null/undefined)
 * @param now - Data de referência (padrão: agora). Útil para testes.
 * @returns String humanizada ou null se a data for inválida
 *
 * @example
 * ```ts
 * humanizeDate(new Date('2025-12-22T10:30:00'))
 * // Retorna: "Há 2 horas"
 *
 * humanizeDate('2025-12-22T10:30:00')
 * // Retorna: "Há 2 horas"
 *
 * humanizeDate(null)
 * // Retorna: null
 * ```
 */
export function humanizeDate(
  date: string | Date | null | undefined,
  now: Date = new Date()
): string | null {
  // Validação de entrada
  if (!date) {
    return null
  }

  // Converte string para Date se necessário
  let dateObj: Date
  if (typeof date === 'string') {
    dateObj = new Date(date)
  } else {
    dateObj = date
  }

  // Valida se a data é válida
  if (isNaN(dateObj.getTime())) {
    return null
  }

  // Calcula a diferença em milissegundos
  const diffMs = now.getTime() - dateObj.getTime()

  // Encontra a primeira regra que corresponde
  for (const rule of humanizationRules) {
    if (rule.matches(diffMs, dateObj, now)) {
      return rule.format(diffMs, dateObj, now)
    }
  }

  // Fallback (não deveria chegar aqui devido à regra de fallback)
  return dateObj.toLocaleString('pt-BR')
}

/**
 * Exporta as regras para permitir extensão/testes
 */
export { humanizationRules }

