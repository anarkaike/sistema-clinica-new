import { describe, it, expect } from 'vitest'
import { appointmentMatches } from '../utils/filter'

describe('appointmentMatches', () => {
    it('matches private/public notes and source ignoring case', () => {
        const appointment = {
            notes_private: 'Retorno Pós-Operatório',
            notes_public: 'Paciente prefere janela da manhã',
            source: 'portal-online'
        }

        expect(appointmentMatches(appointment, 'retorno')).toBe(true)
        expect(appointmentMatches(appointment, 'MANHÃ')).toBe(true)
        expect(appointmentMatches(appointment, 'portal')).toBe(true)
        expect(appointmentMatches(appointment, 'financeiro')).toBe(false)
    })
})
