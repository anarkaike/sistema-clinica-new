<?php

namespace App\Models\Traits;

use App\Services\TenantContext;
use Illuminate\Support\Facades\Schema;

trait TenantOwned
{
    protected static array $tenantColumnCache = [];

    public function getTenantColumn(): string
    {
        return property_exists($this, 'tenantColumn') ? $this->tenantColumn : 'business_id';
    }

    public function scopeForBusiness($query, int $businessId)
    {
        $column = $this->getTenantColumn();
        $table = $this->getTable();

        return $query->where($table.'.'.$column, $businessId);
    }

    /**
     * Resolve o modelo via route binding aplicando filtro de business_id.
     * Isso garante que authorizeResource funcione corretamente com multi-tenancy.
     */
    public function resolveRouteBinding($value, $field = null)
    {
        $column = $field ?: $this->getRouteKeyName();
        $query = $this->where($column, $value);

        // Aplicar filtro de business_id se disponível no contexto
        try {
            $ctx = TenantContext::fromRequest(request());
            $businessId = $ctx->businessId();
            if ($businessId) {
                $tenantColumn = $this->getTenantColumn();
                $table = $this->getTable();
                $key = $table.'.'.$tenantColumn;
                
                // Verificar se a coluna existe (usando cache)
                if (! array_key_exists($key, self::$tenantColumnCache)) {
                    self::$tenantColumnCache[$key] = Schema::hasColumn($table, $tenantColumn);
                }
                
                if (self::$tenantColumnCache[$key]) {
                    $query->where($table.'.'.$tenantColumn, $businessId);
                }
            }
        } catch (\Throwable $e) {
            // Se não conseguir obter o contexto, continua sem filtro
            // (pode acontecer em testes ou contextos especiais)
        }

        $model = $query->first();
        
        // Log para diagnóstico
        \Illuminate\Support\Facades\Log::info('TenantOwned::resolveRouteBinding', [
            'model_class' => static::class,
            'value' => $value,
            'field' => $column,
            'business_id_filter' => $businessId ?? null,
            'model_found' => $model !== null,
            'model_business_id' => $model?->business_id ?? null,
        ]);

        return $model;
    }

    public static function bootTenantOwned(): void
    {
        static::creating(function ($model) {
            $column = method_exists($model, 'getTenantColumn') ? $model->getTenantColumn() : 'business_id';
            $table = $model->getTable();
            $key = $table.'.'.$column;
            if (! array_key_exists($key, self::$tenantColumnCache)) {
                self::$tenantColumnCache[$key] = Schema::hasColumn($table, $column);
            }
            if (! self::$tenantColumnCache[$key]) {
                return;
            }
            if (empty($model->{$column})) {
                $ctx = TenantContext::fromRequest(request());
                $id = $ctx->businessId();
                if ($id) {
                    $model->{$column} = $id;
                }
            }
        });
    }
}
