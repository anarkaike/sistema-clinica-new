import { vi } from 'vitest'

if (typeof globalThis.Intl === 'undefined') {
    // @ts-ignore
    globalThis.Intl = {}
}

class DateTimeFormatMock implements Intl.DateTimeFormat {
    constructor(locale?: string, options?: Intl.DateTimeFormatOptions) {
        this.locale = locale || 'en'
        this.options = options || {}
    }

    locale: string
    options: Intl.DateTimeFormatOptions

    format(date: number | Date): string {
        const d = typeof date === 'number' ? new Date(date) : date
        return d.toISOString()
    }

    formatToParts(date: number | Date): Intl.DateTimeFormatPart[] {
        return [{ type: 'literal', value: this.format(date) }]
    }

    resolvedOptions(): Intl.ResolvedDateTimeFormatOptions & { now: () => number } {
        return {
            locale: this.locale,
            calendar: 'gregory',
            numberingSystem: 'latn',
            timeZone: this.options.timeZone || 'UTC',
            now: () => Date.now(),
        } as Intl.ResolvedDateTimeFormatOptions & { now: () => number }
    }

    // Required by interface but unused
    public formatRange(start: Date | number, end: Date | number): string {
        return `${this.format(start)} - ${this.format(end)}`
    }

    public formatRangeToParts(start: Date | number, end: Date | number): Intl.DateTimeFormatPart[] {
        return [
            { type: 'literal', value: this.format(start) },
            { type: 'literal', value: ' - ' },
            { type: 'literal', value: this.format(end) },
        ]
    }
}

class NumberFormatMock implements Intl.NumberFormat {
    constructor(locale?: string, options?: Intl.NumberFormatOptions) {
        this.locale = locale || 'en'
        this.options = options || {}
    }

    locale: string
    options: Intl.NumberFormatOptions

    format(value: number): string {
        return String(value)
    }

    formatToParts(value: number): Intl.NumberFormatPart[] {
        return [{ type: 'literal', value: this.format(value) }]
    }

    resolvedOptions(): Intl.ResolvedNumberFormatOptions {
        return {
            locale: this.locale,
            numberingSystem: 'latn',
            style: this.options.style || 'decimal',
        } as Intl.ResolvedNumberFormatOptions
    }
}

class RelativeTimeFormatMock implements Intl.RelativeTimeFormat {
    constructor(locale?: string, options?: Intl.RelativeTimeFormatOptions) {
        this.locale = locale || 'en'
        this.options = options || {}
    }

    locale: string
    options: Intl.RelativeTimeFormatOptions

    format(value: number, unit: Intl.RelativeTimeFormatUnit): string {
        return `${value} ${unit}`
    }

    formatToParts(value: number, unit: Intl.RelativeTimeFormatUnit): Intl.RelativeTimeFormatPart[] {
        return [{ type: 'literal', value: this.format(value, unit) }]
    }

    resolvedOptions(): Intl.ResolvedRelativeTimeFormatOptions {
        return {
            locale: this.locale,
            numberingSystem: 'latn',
            style: this.options.style || 'long',
            numeric: this.options.numeric || 'always',
        }
    }
}

if (!Intl.DateTimeFormat) {
    // @ts-ignore
    Intl.DateTimeFormat = DateTimeFormatMock
}

if (!Intl.NumberFormat) {
    // @ts-ignore
    Intl.NumberFormat = NumberFormatMock
}

if (!Intl.RelativeTimeFormat) {
    // @ts-ignore
    Intl.RelativeTimeFormat = RelativeTimeFormatMock
}

// Provide deterministic Date.now for tests when needed
vi.stubGlobal('performance', {
    now: () => Date.now(),
})
