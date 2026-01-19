import type { LogLevel } from './logger.types'

/**
 * Logger Wrapper - Sistema centralizado de logging
 * 
 * Encapsula todos os métodos console.* em um único lugar,
 * permitindo controle condicional baseado no ambiente.
 * 
 * Uso:
 * ```ts
 * import { logger } from '@/utils/logger'
 * 
 * logger.log('Mensagem de debug')
 * logger.error('Erro crítico', error)
 * logger.info('Informação importante')
 * logger.warn('Aviso')
 * ```
 * 
 * Benefícios:
 * - Logs apenas em desenvolvimento (DEV)
 * - Fácil migração futura para sistema robusto (Sentry, LogRocket, etc)
 * - Controle centralizado de todos os logs
 * - Type-safe com TypeScript
 */

const isDev = import.meta.env.DEV

class Logger {
    /**
     * Log genérico (console.log)
     * Usado para debug geral durante desenvolvimento
     */
    log(...args: any[]): void {
        if (isDev) {
            console.log(...args)
        }
    }

    /**
     * Log de erro (console.error)
     * Usado para erros críticos que precisam atenção
     */
    error(...args: any[]): void {
        if (isDev) {
            console.error(...args)
        }
        // TODO: Futuramente enviar para Sentry/LogRocket
        // if (import.meta.env.PROD) {
        //   Sentry.captureException(args[0])
        // }
    }

    /**
     * Log de informação (console.info)
     * Usado para informações importantes mas não críticas
     */
    info(...args: any[]): void {
        if (isDev) {
            console.info(...args)
        }
    }

    /**
     * Log de aviso (console.warn)
     * Usado para avisos que merecem atenção
     */
    warn(...args: any[]): void {
        if (isDev) {
            console.warn(...args)
        }
        // TODO: Futuramente enviar para sistema de monitoramento
    }

    /**
     * Log de debug (console.debug)
     * Usado para debug detalhado
     */
    debug(...args: any[]): void {
        if (isDev) {
            console.debug(...args)
        }
    }

    /**
     * Log de tabela (console.table)
     * Útil para visualizar arrays/objetos
     */
    table(data: any, columns?: string[]): void {
        if (isDev) {
            console.table(data, columns)
        }
    }

    /**
     * Agrupa logs relacionados (console.group)
     */
    group(label: string): void {
        if (isDev) {
            console.group(label)
        }
    }

    /**
     * Agrupa logs relacionados colapsado (console.groupCollapsed)
     */
    groupCollapsed(label: string): void {
        if (isDev) {
            console.groupCollapsed(label)
        }
    }

    /**
     * Fecha grupo de logs (console.groupEnd)
     */
    groupEnd(): void {
        if (isDev) {
            console.groupEnd()
        }
    }

    /**
     * Timer para medir performance (console.time)
     */
    time(label: string): void {
        if (isDev) {
            console.time(label)
        }
    }

    /**
     * Finaliza timer (console.timeEnd)
     */
    timeEnd(label: string): void {
        if (isDev) {
            console.timeEnd(label)
        }
    }

    /**
     * Trace de stack (console.trace)
     */
    trace(...args: any[]): void {
        if (isDev) {
            console.trace(...args)
        }
    }

    /**
     * Assert condicional (console.assert)
     */
    assert(condition: boolean, ...args: any[]): void {
        if (isDev) {
            console.assert(condition, ...args)
        }
    }

    /**
     * Limpa console (console.clear)
     */
    clear(): void {
        if (isDev) {
            console.clear()
        }
    }

    /**
     * Contador (console.count)
     */
    count(label?: string): void {
        if (isDev) {
            console.count(label)
        }
    }

    /**
     * Reseta contador (console.countReset)
     */
    countReset(label?: string): void {
        if (isDev) {
            console.countReset(label)
        }
    }

    /**
     * Log contextual com prefixo
     * Útil para identificar origem do log
     */
    withContext(context: string) {
        return {
            log: (...args: any[]) => this.log(`[${context}]`, ...args),
            error: (...args: any[]) => this.error(`[${context}]`, ...args),
            info: (...args: any[]) => this.info(`[${context}]`, ...args),
            warn: (...args: any[]) => this.warn(`[${context}]`, ...args),
            debug: (...args: any[]) => this.debug(`[${context}]`, ...args),
        }
    }
}

// Exporta instância singleton
export const logger = new Logger()

// Export default para compatibilidade
export default logger
