<?php

namespace App\Services\Cache;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;

/**
 * Serviço centralizado para gerenciamento de cache de lookups.
 *
 * Detecta automaticamente se o driver de cache suporta tags (Redis/Memcached)
 * e usa a estratégia adequada para invalidação.
 *
 * @see https://laravel.com/docs/12.x/cache#cache-tags
 */
class LookupCacheService
{
    /**
     * Prefixo padrão para chaves de cache de lookups.
     */
    public const PREFIX = 'lookups';

    /**
     * Tag para cache de lookups.
     */
    public const TAG_LOOKUPS = 'lookups';

    /**
     * TTL padrão para cache de lookups (24 horas).
     */
    public const DEFAULT_TTL = 86400;

    /**
     * Verifica se o driver de cache atual suporta tags.
     */
    public function supportsTags(): bool
    {
        try {
            $store = Cache::getStore();
            return method_exists($store, 'tags');
        } catch (\Throwable) {
            return false;
        }
    }

    /**
     * Invalida cache de lookups por tipo.
     */
    public function forgetByType(string $type): void
    {
        $key = $this->getTypeKey($type);

        try {
            if ($this->supportsTags()) {
                Cache::tags([self::TAG_LOOKUPS])->forget($key);
            } else {
                Cache::forget($key);
            }
        } catch (\Throwable) {
            // Fallback para forget simples se tags falharem
            Cache::forget($key);
        }

        Log::debug("[LookupCacheService] Forgot lookups cache for type={$type}");
    }

    /**
     * Invalida todo o cache de lookups.
     */
    public function forgetAll(): void
    {
        if ($this->supportsTags()) {
            Cache::tags([self::TAG_LOOKUPS])->flush();
            Log::debug('[LookupCacheService] Flushed all lookups cache via tags');
        } else {
            Cache::forget($this->getAllKey());
            Log::debug('[LookupCacheService] Forgot all lookups cache key');
        }
    }

    /**
     * Armazena lookups por tipo no cache.
     */
    public function rememberByType(string $type, callable $callback, ?int $ttl = null): mixed
    {
        $key = $this->getTypeKey($type);
        $ttl = $ttl ?? self::DEFAULT_TTL;

        if ($this->supportsTags()) {
            return Cache::tags([self::TAG_LOOKUPS])
                ->remember($key, $ttl, $callback);
        }

        return Cache::remember($key, $ttl, $callback);
    }

    /**
     * Armazena todos os lookups no cache.
     */
    public function rememberAll(callable $callback, ?int $ttl = null): mixed
    {
        $key = $this->getAllKey();
        $ttl = $ttl ?? self::DEFAULT_TTL;

        if ($this->supportsTags()) {
            return Cache::tags([self::TAG_LOOKUPS])
                ->remember($key, $ttl, $callback);
        }

        return Cache::remember($key, $ttl, $callback);
    }

    /**
     * Gera chave de cache para lookups por tipo.
     */
    public function getTypeKey(string $type): string
    {
        return self::PREFIX . "_type_{$type}";
    }

    /**
     * Gera chave de cache para todos os lookups.
     */
    public function getAllKey(): string
    {
        return self::PREFIX . '_all';
    }
}
