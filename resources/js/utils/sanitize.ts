import DOMPurify from 'dompurify'

/**
 * Configuração padrão do DOMPurify para sanitização de HTML
 */
const DEFAULT_CONFIG: DOMPurify.Config = {
    // Tags HTML permitidas (apenas formatação básica)
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'br', 'p', 'span', 'a', 'ul', 'ol', 'li'],

    // Atributos permitidos
    ALLOWED_ATTR: ['href', 'target', 'rel', 'class'],

    // Força target="_blank" em links externos
    ADD_ATTR: ['target'],

    // Remove scripts e event handlers
    FORBID_TAGS: ['script', 'style', 'iframe', 'object', 'embed'],
    FORBID_ATTR: ['onerror', 'onload', 'onclick', 'onmouseover'],

    // Retorna string vazia se input for vazio
    RETURN_DOM: false,
    RETURN_DOM_FRAGMENT: false,
}

/**
 * Sanitiza HTML removendo scripts maliciosos e tags perigosas
 * 
 * @param dirty - HTML não sanitizado (potencialmente perigoso)
 * @param config - Configuração customizada do DOMPurify (opcional)
 * @returns HTML sanitizado e seguro
 * 
 * @example
 * ```ts
 * const safe = sanitizeHtml('<p>Hello <script>alert("XSS")</script></p>')
 * // Retorna: '<p>Hello </p>'
 * ```
 */
export function sanitizeHtml(dirty: string | null | undefined, config?: DOMPurify.Config): string {
    if (!dirty) return ''

    const mergedConfig = { ...DEFAULT_CONFIG, ...config }
    return DOMPurify.sanitize(dirty, mergedConfig)
}

/**
 * Sanitiza HTML permitindo apenas texto puro (sem tags)
 * 
 * @param dirty - HTML não sanitizado
 * @returns Texto puro sem tags HTML
 * 
 * @example
 * ```ts
 * const text = sanitizeText('<p>Hello <b>World</b></p>')
 * // Retorna: 'Hello World'
 * ```
 */
export function sanitizeText(dirty: string | null | undefined): string {
    if (!dirty) return ''

    return DOMPurify.sanitize(dirty, {
        ALLOWED_TAGS: [],
        ALLOWED_ATTR: [],
    })
}

/**
 * Sanitiza HTML permitindo apenas formatação básica (negrito, itálico, quebra de linha)
 * 
 * @param dirty - HTML não sanitizado
 * @returns HTML sanitizado com formatação básica
 * 
 * @example
 * ```ts
 * const formatted = sanitizeBasicFormatting('<p>Hello <b>World</b> <script>alert("XSS")</script></p>')
 * // Retorna: '<p>Hello <b>World</b> </p>'
 * ```
 */
export function sanitizeBasicFormatting(dirty: string | null | undefined): string {
    if (!dirty) return ''

    return DOMPurify.sanitize(dirty, {
        ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'br', 'p'],
        ALLOWED_ATTR: [],
    })
}

/**
 * Sanitiza HTML permitindo links seguros
 * 
 * @param dirty - HTML não sanitizado
 * @returns HTML sanitizado com links seguros
 * 
 * @example
 * ```ts
 * const withLinks = sanitizeWithLinks('<a href="https://example.com">Link</a>')
 * // Retorna: '<a href="https://example.com" target="_blank" rel="noopener noreferrer">Link</a>'
 * ```
 */
export function sanitizeWithLinks(dirty: string | null | undefined): string {
    if (!dirty) return ''

    return DOMPurify.sanitize(dirty, {
        ALLOWED_TAGS: ['a', 'b', 'i', 'em', 'strong', 'br', 'p', 'span'],
        ALLOWED_ATTR: ['href', 'target', 'rel'],
        ADD_ATTR: ['target', 'rel'],
        // Hook para adicionar rel="noopener noreferrer" em links externos
        HOOKS: {
            afterSanitizeAttributes: (node) => {
                if (node.tagName === 'A') {
                    node.setAttribute('target', '_blank')
                    node.setAttribute('rel', 'noopener noreferrer')
                }
            },
        },
    })
}
