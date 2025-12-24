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
     *
     * IMPORTANTE: Quando chamado pelo middleware 'can' do authorizeResource,
     * o filtro de business_id pode não ser aplicado se o TenantContext não conseguir
     * obter o business_id do request. Nesse caso, retorna o modelo sem filtro e deixa
     * a policy verificar a autorização.
     */
    public function resolveRouteBinding($value, $field = null)
    {
        // Log IMEDIATO no início para garantir que seja capturado
        \Illuminate\Support\Facades\Log::info('TenantOwned::resolveRouteBinding - CALLED', [
            'model_class' => get_class($this),
            'value' => $value,
            'field' => $field,
            'route_key_name' => $this->getRouteKeyName(),
            'backtrace' => array_slice(debug_backtrace(DEBUG_BACKTRACE_IGNORE_ARGS, 5), 0, 3),
        ]);

        $column = $field ?: $this->getRouteKeyName();
        $query = $this->where($column, $value);

        $businessId = null;
        $appliedFilter = false;

        // Aplicar filtro de business_id se disponível no contexto
        try {
            $request = request();
            if ($request) {
                $ctx = TenantContext::fromRequest($request);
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
                        $appliedFilter = true;
                    }
                }
            }
        } catch (\Throwable $e) {
            // Se não conseguir obter o contexto, continua sem filtro
            // (pode acontecer em testes ou contextos especiais)
            \Illuminate\Support\Facades\Log::debug('TenantOwned::resolveRouteBinding - Error getting context', [
                'error' => $e->getMessage(),
                'model_class' => static::class,
            ]);
        }

        $model = $query->first();

        // Log para diagnóstico - SEMPRE logar para testes
        \Illuminate\Support\Facades\Log::info('TenantOwned::resolveRouteBinding', [
            'model_class' => get_class($this),
            'value' => $value,
            'field' => $column,
            'business_id_filter' => $businessId,
            'filter_applied' => $appliedFilter,
            'model_found' => $model !== null,
            'model_business_id' => $model?->business_id ?? null,
            'model_key' => $model?->getKey() ?? null,
            'query_sql' => $query->toSql(),
            'query_bindings' => $query->getBindings(),
            'x_business_id_header' => request()?->header('X-Business-Id'),
        ]);

        // Se o modelo não foi encontrado e temos um filtro de business_id,
        // isso pode indicar que o modelo não pertence ao business_id do contexto
        if (! $model && $appliedFilter) {
            \Illuminate\Support\Facades\Log::warning('TenantOwned::resolveRouteBinding - Model not found with business_id filter', [
                'model_class' => get_class($this),
                'value' => $value,
                'business_id_filter' => $businessId,
                'query_sql' => $query->toSql(),
                'query_bindings' => $query->getBindings(),
            ]);
        }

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
