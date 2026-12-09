<?php

namespace App\Models\Traits;

use App\Services\TenantContext;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\Auth;

trait HasVisibility
{
    /**
     * Scope para filtrar documentos por nível de visibilidade
     * Aplica filtros baseados no contexto do usuário atual
     */
    public function scopeVisibleToCurrentUser(Builder $query): Builder
    {
        $user = Auth::user();
        if (! $user) {
            // Se não há usuário autenticado, apenas documentos públicos via link
            return $query->where('visibility_level', 'public_link');
        }

        $ctx = TenantContext::fromRequest(request());
        $businessId = $ctx->businessId();
        $businessUnitId = $businessId !== null ? $user->membershipForBusiness($businessId)?->business_unit_id : null;

        return $query->where(function ($q) use ($user, $businessId, $businessUnitId) {
            // Private: apenas o dono pode ver
            $q->where(function ($subQ) use ($user) {
                $subQ->where('visibility_level', 'private')
                    ->where('owner_id', $user->id);
            })
                // Unit: usuários da mesma unidade
                ->orWhere(function ($subQ) use ($businessUnitId) {
                    if ($businessUnitId) {
                        $subQ->where('visibility_level', 'unit')
                            ->where('business_unit_id', $businessUnitId);
                    }
                })
                // Business: todos do mesmo business
                ->orWhere(function ($subQ) use ($businessId) {
                    if ($businessId) {
                        $subQ->where('visibility_level', 'business')
                            ->where('business_id', $businessId);
                    }
                })
                // Public link: acessível via token (será validado no middleware)
                ->orWhere('visibility_level', 'public_link')
                // Global: documentos globais (is_global = true)
                ->orWhere('is_global', true);
        });
    }

    /**
     * Scope para documentos privados (apenas do dono)
     */
    public function scopePrivate(Builder $query, ?int $userId = null): Builder
    {
        $userId = $userId ?? Auth::id();

        return $query->where('visibility_level', 'private')
            ->where('owner_id', $userId);
    }

    /**
     * Scope para documentos de unidade
     */
    public function scopeUnit(Builder $query, ?int $businessUnitId = null): Builder
    {
        if (! $businessUnitId) {
            $user = Auth::user();
            $ctx = TenantContext::fromRequest(request());
            $businessId = $ctx->businessId();
            $businessUnitId = $user?->membershipForBusiness($businessId)?->business_unit_id;
        }

        if (! $businessUnitId) {
            return $query->whereRaw('1 = 0'); // Retorna vazio se não há business_unit_id
        }

        return $query->where('visibility_level', 'unit')
            ->where('business_unit_id', $businessUnitId);
    }

    /**
     * Scope para documentos de business
     */
    public function scopeBusiness(Builder $query, ?int $businessId = null): Builder
    {
        if (! $businessId) {
            $ctx = TenantContext::fromRequest(request());
            $businessId = $ctx->businessId();
        }

        if (! $businessId) {
            return $query->whereRaw('1 = 0'); // Retorna vazio se não há business_id
        }

        return $query->where('visibility_level', 'business')
            ->where('business_id', $businessId);
    }

    /**
     * Scope para documentos públicos via link
     */
    public function scopePublicLink(Builder $query, ?string $publicToken = null): Builder
    {
        $query = $query->where('visibility_level', 'public_link');

        if ($publicToken) {
            $query->where('public_token', $publicToken);
        }

        return $query;
    }

    /**
     * Scope para documentos globais
     */
    public function scopeGlobal(Builder $query): Builder
    {
        return $query->where('is_global', true);
    }

    /**
     * Verifica se o usuário atual tem acesso ao documento
     */
    public function isAccessibleBy(?int $userId = null): bool
    {
        $userId = $userId ?? Auth::id();
        if (! $userId) {
            // Usuário não autenticado: apenas public_link
            return $this->visibility_level === 'public_link';
        }

        $user = Auth::user();
        $ctx = TenantContext::fromRequest(request());
        $businessId = $ctx->businessId();
        $membership = $businessId !== null ? $user->membershipForBusiness($businessId) : null;
        $businessUnitId = $membership?->business_unit_id;

        // Private: apenas o dono
        if ($this->visibility_level === 'private') {
            return $this->owner_id === $userId;
        }

        // Unit: mesma unidade
        if ($this->visibility_level === 'unit') {
            return $businessUnitId !== null && $this->business_unit_id === $businessUnitId;
        }

        // Business: mesmo business
        if ($this->visibility_level === 'business') {
            return $businessId !== null && $this->business_id === $businessId;
        }

        // Public link: sempre acessível (validação de token no middleware)
        if ($this->visibility_level === 'public_link') {
            return true;
        }

        // Global: sempre acessível
        if ($this->is_global) {
            return true;
        }

        return false;
    }
}
