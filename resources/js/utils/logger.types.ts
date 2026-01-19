/**
 * Tipos para o sistema de logging
 */

export type LogLevel = 'log' | 'error' | 'info' | 'warn' | 'debug'

export interface LogContext {
    timestamp: string
    level: LogLevel
    message: string
    data?: any
    context?: string
}

export interface LoggerConfig {
    enabled: boolean
    minLevel?: LogLevel
    remote?: {
        endpoint: string
        apiKey: string
    }
}
