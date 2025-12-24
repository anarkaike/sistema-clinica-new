/**
 * Logger configurável para testes Playwright
 * 
 * Substitui console.log/error/warn por logger com níveis configuráveis
 * via variável de ambiente PLAYWRIGHT_LOG_LEVEL.
 * 
 * @example
 * ```typescript
 * import { logger } from '../utils';
 * 
 * logger.info('Mensagem informativa');
 * logger.debug('Mensagem de debug');
 * logger.warn('Aviso');
 * logger.error('Erro');
 * 
 * // Com contexto
 * const authLogger = createLogger('[AUTH]');
 * authLogger.info('Login realizado');
 * ```
 */

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const LOG_LEVELS: Record<LogLevel, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
};

/**
 * Obtém o nível de log configurado
 */
function getLogLevel(): LogLevel {
  const envLevel = (process.env.PLAYWRIGHT_LOG_LEVEL || 'info').toLowerCase() as LogLevel;
  return LOG_LEVELS[envLevel] !== undefined ? envLevel : 'info';
}

/**
 * Verifica se um nível de log deve ser exibido
 */
function shouldLog(level: LogLevel): boolean {
  const currentLevel = getLogLevel();
  return LOG_LEVELS[level] >= LOG_LEVELS[currentLevel];
}

/**
 * Interface do logger
 */
export interface Logger {
  debug(...args: unknown[]): void;
  info(...args: unknown[]): void;
  warn(...args: unknown[]): void;
  error(...args: unknown[]): void;
}

/**
 * Cria uma instância de logger com prefixo opcional
 * 
 * @param prefix - Prefixo para todas as mensagens (ex: '[AUTH]')
 * @returns Instância do logger
 */
export function createLogger(prefix?: string): Logger {
  const formatMessage = (level: string, ...args: unknown[]): unknown[] => {
    const timestamp = new Date().toISOString().split('T')[1].split('.')[0];
    const prefixStr = prefix ? `${prefix} ` : '';
    return [`[${timestamp}] ${prefixStr}[${level.toUpperCase()}]`, ...args];
  };

  return {
    debug(...args: unknown[]): void {
      if (shouldLog('debug')) {
        console.log(...formatMessage('debug', ...args));
      }
    },
    info(...args: unknown[]): void {
      if (shouldLog('info')) {
        console.log(...formatMessage('info', ...args));
      }
    },
    warn(...args: unknown[]): void {
      if (shouldLog('warn')) {
        console.warn(...formatMessage('warn', ...args));
      }
    },
    error(...args: unknown[]): void {
      if (shouldLog('error')) {
        console.error(...formatMessage('error', ...args));
      }
    },
  };
}

/**
 * Logger padrão (sem prefixo)
 */
export const logger = createLogger();

