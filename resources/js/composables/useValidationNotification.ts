import { notification } from 'ant-design-vue'
import { h } from 'vue'
import type { FieldError } from './useFormErrors'

/**
 * Composable para exibir notificações de erro de validação
 * com mensagens claras e persistentes
 */
export function useValidationNotification() {
    /**
     * Exibe notificação de erro de validação com lista de campos e mensagens
     * @param errors - Array de erros de campo
     * @param options - Opções adicionais de notificação
     */
    const showValidationErrors = (
        errors: FieldError[],
        options?: {
            title?: string
            duration?: number
            persistent?: boolean
        }
    ) => {
        if (errors.length === 0) return

        const { title = 'Erro de Validação', duration = 0, persistent = true } = options || {}

        // Construir descrição usando VNodes para suportar formatação (negrito)
        const description = h('div', {}, errors.map(({ field, message }) => {
            const fieldLabel = getFieldLabel(field)
            return h('div', { key: field, style: { marginBottom: '4px' } }, [
                h('strong', {}, `${fieldLabel}: `),
                message
            ])
        }))

        notification.error({
            message: title,
            description: description as any, // Cast necessário pois tipos do ant-design podem não estar atualizados
            duration: persistent ? duration : 4.5,
            placement: 'topRight',
            style: {
                width: '450px',
                backgroundColor: '#fff1f0',
                border: '2px solid #ff4d4f',
            },
        })
    }

    /**
     * Exibe notificação de erro único
     */
    const showSingleError = (field: string, message: string) => {
        showValidationErrors([{ field, message }])
    }

    /**
     * Traduz nome técnico do campo para label amigável
     */
    const getFieldLabel = (field: string): string => {
        const fieldLabels: Record<string, string> = {
            name: 'Nome',
            full_name: 'Nome Completo',
            email: 'E-mail',
            password: 'Senha',
            password_confirmation: 'Confirmação de Senha',
            phone: 'Telefone',
            cpf: 'CPF',
            birth_date: 'Data de Nascimento',
            role: 'Perfil',
            is_active: 'Status',
            avatar_url: 'Foto de Perfil',
            business_id: 'Empresa',
            _general: 'Geral',
        }

        return fieldLabels[field] || field
    }

    /**
     * Fecha todas as notificações de erro
     */
    const closeAll = () => {
        notification.destroy()
    }

    return {
        showValidationErrors,
        showSingleError,
        closeAll,
    }
}
