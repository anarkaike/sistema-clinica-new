import { appointmentMatches, scopeByBusiness } from './filter'

describe('appointments/utils/filter', () => {
    describe('appointmentMatches', () => {
        it('matches by private and public notes ignoring case', () => {
            const appointment = {
                notes_private: 'Retorno Pós-Operatório',
                notes_public: 'Paciente prefere janela da manhã'
            }

            expect(appointmentMatches(appointment, 'retorno')).toBe(true)
            expect(appointmentMatches(appointment, 'MANHÃ')).toBe(true)
            expect(appointmentMatches(appointment, 'CARDIO')).toBe(false)
        })

        it('matches by source field when notes are empty', () => {
            const appointment = {
                source: 'portal-online'
            }

            expect(appointmentMatches(appointment, 'Portal')).toBe(true)
        })
    })

    describe('scopeByBusiness', () => {
        const sample = [
            { id: 1, business_id: 10 },
            { id: 2, business_id: 20 },
            { id: 3, business_id: null }
        ]

        it('returns all appointments when business id is falsy', () => {
            expect(scopeByBusiness(sample, 0)).toEqual(sample)
        })

        it('filters appointments that belong to another business', () => {
            const filtered = scopeByBusiness(sample, 10)

            expect(filtered).toEqual([
                { id: 1, business_id: 10 },
                { id: 3, business_id: null }
            ])
        })
    })
})
