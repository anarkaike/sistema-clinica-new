<?php

namespace App\Services\Cache;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;

/**
 * Serviço centralizado para gerenciamento de cache de permissões.
 *
 * Detecta automaticamente se o driver de cache suporta tags (Redis/Memcached)
 * e usa a estratégia adequada para invalidação.
 *
 * @see https://laravel.com/docs/12.x/cache#cache-tags
 */
class PermissionCacheService
{
    /**
     * Prefixo padrão para chaves de cache de permissões.
     */
    public const PREFIX = 'permissions';

    /**
     * Tags disponíveis para cache de permissões.
     */
    public const TAG_PERMISSIONS = 'permissions';
    public const TAG_ROLES = 'roles';
    public const TAG_USER_PERMISSIONS = 'user_permissions';

    /**
     * TTL padrão para cache de permissões (24 horas).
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
     * Invalida todo o cache de permissões.
     */
    public function forgetAllPermissions(): void
    {
        try {
            if ($this->supportsTags()) {
                Cache::tags([self::TAG_PERMISSIONS])->flush();
                Log::debug('[PermissionCacheService] Flushed all permissions cache via tags');
            } else {
                Cache::forget($this->getAllPermissionsKey());
                Log::debug('[PermissionCacheService] Forgot all permissions cache key');
            }
        } catch (\Throwable) {
            // Fallback para forget simples se tags falharem
            Cache::forget($this->getAllPermissionsKey());
            Log::debug('[PermissionCacheService] Forgot all permissions cache key (fallback)');
        }
    }

    /**
     * Invalida cache de permissões de um role específico.
     */
    public function forgetRolePermissions(int $roleId): void
    {
        $key = $this->getRolePermissionsKey($roleId);

        try {
            if ($this->supportsTags()) {
                Cache::tags([self::TAG_ROLES, self::TAG_PERMISSIONS])->forget($key);
            } else {
                Cache::forget($key);
            }
        } catch (\Throwable) {
            Cache::forget($key);
        }

        Log::debug("[PermissionCacheService] Forgot role permissions cache for role_id={$roleId}");
    }

    /**
     * Invalida cache de permissões de um usuário específico.
     */
    public function forgetUserPermissions(int $userId): void
    {
        $key = $this->getUserPermissionsKey($userId);

        try {
            if ($this->supportsTags()) {
                Cache::tags([self::TAG_USER_PERMISSIONS])->forget($key);
            } else {
                Cache::forget($key);
            }
        } catch (\Throwable) {
            Cache::forget($key);
        }

        Log::debug("[PermissionCacheService] Forgot user permissions cache for user_id={$userId}");
    }

    /**
     * Invalida todo o cache de roles e permissões associadas.
     */
    public function forgetAllRoles(): void
    {
        try {
            if ($this->supportsTags()) {
                Cache::tags([self::TAG_ROLES])->flush();
                Log::debug('[PermissionCacheService] Flushed all roles cache via tags');
            } else {
                Cache::forget($this->getAllRolesKey());
                Log::debug('[PermissionCacheService] Forgot all roles cache key');
            }
        } catch (\Throwable) {
            Cache::forget($this->getAllRolesKey());
            Log::debug('[PermissionCacheService] Forgot all roles cache key (fallback)');
        }

        // Também invalida permissões pois roles afetam permissões
        $this->forgetAllPermissions();
    }

    /**
     * Armazena permissões de um role no cache.
     */
    public function rememberRolePermissions(int $roleId, callable $callback, ?int $ttl = null): mixed
    {
        $key = $this->getRolePermissionsKey($roleId);
        $ttl = $ttl ?? self::DEFAULT_TTL;

        if ($this->supportsTags()) {
            return Cache::tags([self::TAG_ROLES, self::TAG_PERMISSIONS])
                ->remember($key, $ttl, $callback);
        }

        return Cache::remember($key, $ttl, $callback);
    }

    /**
     * Armazena permissões de um usuário no cache.
     */
    public function rememberUserPermissions(int $userId, callable $callback, ?int $ttl = null): mixed
    {
        $key = $this->getUserPermissionsKey($userId);
        $ttl = $ttl ?? self::DEFAULT_TTL;

        if ($this->supportsTags()) {
            return Cache::tags([self::TAG_USER_PERMISSIONS])
                ->remember($key, $ttl, $callback);
        }

        return Cache::remember($key, $ttl, $callback);
    }

    /**
     * Armazena todas as permissões no cache.
     */
    public function rememberAllPermissions(callable $callback, ?int $ttl = null): mixed
    {
        $key = $this->getAllPermissionsKey();
        $ttl = $ttl ?? self::DEFAULT_TTL;

        if ($this->supportsTags()) {
            return Cache::tags([self::TAG_PERMISSIONS])
                ->remember($key, $ttl, $callback);
        }

        return Cache::remember($key, $ttl, $callback);
    }

    /**
     * Gera chave de cache para permissões de um role.
     */
    public function getRolePermissionsKey(int $roleId): string
    {
        return self::PREFIX . "_role_{$roleId}";
    }

    /**
     * Gera chave de cache para permissões de um usuário.
     */
    public function getUserPermissionsKey(int $userId): string
    {
        return self::PREFIX . "_user_{$userId}";
    }

    /**
     * Gera chave de cache para todas as permissões.
     */
    public function getAllPermissionsKey(): string
    {
        return self::PREFIX . '_all';
    }

    /**
     * Gera chave de cache para todos os roles.
     */
    public function getAllRolesKey(): string
    {
        return self::PREFIX . '_roles_all';
    }
}
