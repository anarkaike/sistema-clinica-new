import DOMPurify, { type Config as DOMPurifyConfig } from 'dompurify'

const DEFAULT_CONFIG: DOMPurifyConfig = {
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'br', 'p', 'span', 'a', 'ul', 'ol', 'li'],

    ALLOWED_ATTR: ['href', 'target', 'rel', 'class'],

    ADD_ATTR: ['target'],

    FORBID_TAGS: ['script', 'style', 'iframe', 'object', 'embed'],
    FORBID_ATTR: ['onerror', 'onload', 'onclick', 'onmouseover'],

    RETURN_DOM: false,
    RETURN_DOM_FRAGMENT: false,
}

DOMPurify.addHook('afterSanitizeAttributes', (node) => {
    const el = node as Element
    if (el.tagName === 'A') {
        if (!el.getAttribute('target')) el.setAttribute('target', '_blank')
        if (!el.getAttribute('rel')) el.setAttribute('rel', 'noopener noreferrer')
    }
})

export function sanitizeHtml(dirty: string | null | undefined, config?: DOMPurifyConfig): string {
    if (!dirty) return ''

    const mergedConfig: DOMPurifyConfig = { ...DEFAULT_CONFIG, ...(config || {}) }
    return DOMPurify.sanitize(dirty, mergedConfig) as unknown as string
}

export function sanitizeText(dirty: string | null | undefined): string {
    if (!dirty) return ''

    return DOMPurify.sanitize(dirty, {
        ALLOWED_TAGS: [],
        ALLOWED_ATTR: [],
    } as DOMPurifyConfig) as unknown as string
}

export function sanitizeBasicFormatting(dirty: string | null | undefined): string {
    if (!dirty) return ''

    return DOMPurify.sanitize(dirty, {
        ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'br', 'p'],
        ALLOWED_ATTR: [],
    } as DOMPurifyConfig) as unknown as string
}

export function sanitizeWithLinks(dirty: string | null | undefined): string {
    if (!dirty) return ''

    return DOMPurify.sanitize(dirty, {
        ALLOWED_TAGS: ['a', 'b', 'i', 'em', 'strong', 'br', 'p', 'span'],
        ALLOWED_ATTR: ['href', 'target', 'rel'],
        ADD_ATTR: ['target', 'rel'],
    } as DOMPurifyConfig) as unknown as string
}
