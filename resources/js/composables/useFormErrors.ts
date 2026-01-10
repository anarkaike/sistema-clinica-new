import { ref, computed, type Ref } from 'vue'
import type { ZodError } from 'zod'

export interface FieldError {
    field: string
    message: string
}

export interface FormErrorsState {
    errors: Ref<Map<string, string>>
    hasErrors: Ref<boolean>
    getError: (field: string) => string | undefined
    setError: (field: string, message: string) => void
    setErrors: (errors: FieldError[]) => void
    clearError: (field: string) => void
    clearAll: () => void
    fromZodError: (error: ZodError) => void
    fromApiError: (error: any) => void
    getAllErrors: () => FieldError[]
    getErrorSummary: () => string
}

/**
 * Composable global para gerenciar erros de validação em formulários
 *
 * Uso:
 * ```ts
 * const { errors, getError, setErrors, clearAll } = useFormErrors()
 *
 * // Definir erros
 * setErrors([{ field: 'email', message: 'E-mail inválido' }])
 *
 * // Obter erro de um campo
 * const emailError = getError('email')
 *
 * // Limpar todos os erros
 * clearAll()
 * ```
 */
export function useFormErrors(): FormErrorsState {
    const errors = ref<Map<string, string>>(new Map())

    const hasErrors = computed(() => errors.value.size > 0)

    const getError = (field: string): string | undefined => {
        return errors.value.get(field)
    }

    const setError = (field: string, message: string): void => {
        errors.value.set(field, message)
    }

    const setErrors = (fieldErrors: FieldError[]): void => {
        errors.value.clear()
        fieldErrors.forEach(({ field, message }) => {
            errors.value.set(field, message)
        })
    }

    const clearError = (field: string): void => {
        errors.value.delete(field)
    }

    const clearAll = (): void => {
        errors.value.clear()
    }

    const fromZodError = (error: ZodError): void => {
        const fieldErrors: FieldError[] = error.issues.map(issue => ({
            field: issue.path.join('.'),
            message: issue.message
        }))
        setErrors(fieldErrors)
    }

    const fromApiError = (error: any): void => {
        // Formato Laravel de erros de validação: { errors: { field: ['message'] } }
        if (error?.response?.data?.errors) {
            const apiErrors = error.response.data.errors
            const fieldErrors: FieldError[] = []

            Object.keys(apiErrors).forEach(field => {
                const messages = apiErrors[field]
                if (Array.isArray(messages) && messages.length > 0) {
                    fieldErrors.push({ field, message: messages[0] })
                }
            })

            setErrors(fieldErrors)
        }
        // Formato genérico: { message: 'error' }
        else if (error?.response?.data?.message) {
            // Se não tiver campo específico, armazenar como erro geral
            setError('_general', error.response.data.message)
        }
    }

    const getAllErrors = (): FieldError[] => {
        const allErrors: FieldError[] = []
        errors.value.forEach((message, field) => {
            allErrors.push({ field, message })
        })
        return allErrors
    }

    const getErrorSummary = (): string => {
        const allErrors = getAllErrors()
        if (allErrors.length === 0) return ''

        return allErrors
            .map(({ field, message }) => `• ${field}: ${message}`)
            .join('\n')
    }

    return {
        errors,
        hasErrors,
        getError,
        setError,
        setErrors,
        clearError,
        clearAll,
        fromZodError,
        fromApiError,
        getAllErrors,
        getErrorSummary
    }
}
