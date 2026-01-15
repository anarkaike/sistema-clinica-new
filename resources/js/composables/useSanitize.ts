import { computed, type ComputedRef } from 'vue'
import { sanitizeHtml, sanitizeText, sanitizeBasicFormatting, sanitizeWithLinks } from '@utils/sanitize'

/**
 * Composable para sanitização de HTML em componentes Vue
 * 
 * @example
 * ```vue
 * <script setup lang="ts">
 * const { safe } = useSanitize()
 * const userInput = ref('<script>alert("XSS")</script>Hello')
 * const safeHtml = safe(userInput)
 * </script>
 * 
 * <template>
 *   <div v-html="safeHtml"></div>
 * </template>
 * ```
 */
export function useSanitize() {
    /**
     * Sanitiza HTML de forma reativa
     */
    const safe = (html: ComputedRef<string> | string): ComputedRef<string> => {
        if (typeof html === 'string') {
            return computed(() => sanitizeHtml(html))
        }
        return computed(() => sanitizeHtml(html.value))
    }

    /**
     * Sanitiza para texto puro (sem tags)
     */
    const text = (html: ComputedRef<string> | string): ComputedRef<string> => {
        if (typeof html === 'string') {
            return computed(() => sanitizeText(html))
        }
        return computed(() => sanitizeText(html.value))
    }

    /**
     * Sanitiza permitindo formatação básica
     */
    const basic = (html: ComputedRef<string> | string): ComputedRef<string> => {
        if (typeof html === 'string') {
            return computed(() => sanitizeBasicFormatting(html))
        }
        return computed(() => sanitizeBasicFormatting(html.value))
    }

    /**
     * Sanitiza permitindo links seguros
     */
    const withLinks = (html: ComputedRef<string> | string): ComputedRef<string> => {
        if (typeof html === 'string') {
            return computed(() => sanitizeWithLinks(html))
        }
        return computed(() => sanitizeWithLinks(html.value))
    }

    return {
        safe,
        text,
        basic,
        withLinks,
    }
}
