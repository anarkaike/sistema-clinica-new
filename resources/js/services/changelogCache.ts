import { getJSON } from '@services/http'
import type { ChangelogResponse } from '@/types/changelog'
import { logger } from '@/utils/logger'

const CACHE_KEY = 'changelog:data'
const CACHE_TIMESTAMP_KEY = 'changelog:data:timestamp'
const LAST_VIEWED_SIGNATURE_KEY = 'changelog:last-viewed-signature'
const CACHE_TTL = 5 * 60 * 1000 // 5 minutes

let cache: ChangelogResponse | null = null
let cacheTimestamp = 0
let inflightPromise: Promise<ChangelogResponse | null> | null = null

function isBrowser(): boolean {
    return typeof window !== 'undefined'
}

function getStorage(): Storage | null {
    if (!isBrowser()) {
        return null
    }
    try {
        return window.localStorage ?? window.sessionStorage
    } catch (err) {
        logger.warn('[ChangelogCache] Storage inacessível:', err)
        return null
    }
}

function loadFromStorage(): void {
    if (cache) {
        return
    }

    const storage = getStorage()
    if (!storage) {
        return
    }

    try {
        const stored = storage.getItem(CACHE_KEY)
        const storedTimestamp = storage.getItem(CACHE_TIMESTAMP_KEY)
        if (stored && storedTimestamp) {
            cache = JSON.parse(stored)
            cacheTimestamp = parseInt(storedTimestamp, 10) || 0
        }
    } catch (err) {
        logger.warn('[ChangelogCache] Falha ao ler cache:', err)
        cache = null
        cacheTimestamp = 0
    }
}

function persistCache(): void {
    const storage = getStorage()
    if (!storage) {
        return
    }

    try {
        if (cache) {
            storage.setItem(CACHE_KEY, JSON.stringify(cache))
            storage.setItem(CACHE_TIMESTAMP_KEY, cacheTimestamp.toString())
        } else {
            storage.removeItem(CACHE_KEY)
            storage.removeItem(CACHE_TIMESTAMP_KEY)
        }
    } catch (err) {
        logger.warn('[ChangelogCache] Falha ao salvar cache:', err)
    }
}

function setCache(data: ChangelogResponse | null): void {
    cache = data
    cacheTimestamp = data ? Date.now() : 0
    persistCache()
}

function isCacheValid(ttl = CACHE_TTL): boolean {
    if (!cache) {
        return false
    }
    if (ttl === 0) {
        return true
    }
    return Date.now() - cacheTimestamp < ttl
}

export function getCachedChangelog(): ChangelogResponse | null {
    if (!cache) {
        loadFromStorage()
    }

    if (cache && !isCacheValid()) {
        return null
    }

    return cache
}

interface LoadOptions {
    force?: boolean
}

export async function loadChangelog(options: LoadOptions = {}): Promise<ChangelogResponse | null> {
    const { force = false } = options

    if (!force) {
        const cached = getCachedChangelog()
        if (cached) {
            return cached
        }
    }

    if (inflightPromise) {
        return inflightPromise
    }

    inflightPromise = (async () => {
        const response = await getJSON('/v1/changelog')
        const data = response?.data || response || null
        if (data) {
            setCache(data)
        }
        return cache
    })()

    try {
        return await inflightPromise
    } finally {
        inflightPromise = null
    }
}

export function updateCachedChangelog(mutator: (data: ChangelogResponse) => void): void {
    const current = getCachedChangelog()
    if (!current) {
        return
    }
    const cloned: ChangelogResponse = JSON.parse(JSON.stringify(current))
    mutator(cloned)
    setCache(cloned)
}

export function markVersionsAsViewedInCache(versions: string[]): void {
    if (!versions.length) {
        return
    }

    updateCachedChangelog((data) => {
        const remaining = data.unviewed_versions.filter((version) => !versions.includes(version.version))
        data.unviewed_versions = remaining
        data.unviewed_count = remaining.length
        data.has_unviewed = remaining.length > 0
    })
}

export function clearChangelogCache(): void {
    setCache(null)
}

function extractVersions(data: ChangelogResponse | null): string[] {
    if (!data) {
        return []
    }
    const source = data.unviewed_versions?.length ? data.unviewed_versions : data.versions
    if (!Array.isArray(source)) {
        return []
    }
    return source
        .map((item: any) => (typeof item === 'string' ? item : item?.version))
        .filter(Boolean)
}

export function computeChangelogSignature(data: ChangelogResponse | null): string | null {
    const versions = extractVersions(data)
    if (!versions.length) {
        return null
    }
    return JSON.stringify(versions)
}

export function getLastViewedSignature(): string | null {
    const storage = getStorage()
    if (!storage) {
        return null
    }
    try {
        return storage.getItem(LAST_VIEWED_SIGNATURE_KEY)
    } catch (err) {
        logger.warn('[ChangelogCache] Falha ao ler signature:', err)
        return null
    }
}

export function setLastViewedSignature(signature: string | null): void {
    const storage = getStorage()
    if (!storage) {
        return
    }
    try {
        if (signature) {
            storage.setItem(LAST_VIEWED_SIGNATURE_KEY, signature)
        } else {
            storage.removeItem(LAST_VIEWED_SIGNATURE_KEY)
        }
    } catch (err) {
        logger.warn('[ChangelogCache] Falha ao salvar signature:', err)
    }
}
