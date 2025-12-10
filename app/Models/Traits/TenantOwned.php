<?php

namespace App\Models\Traits;

use App\Services\TenantContext;
use Illuminate\Support\Facades\Schema;

trait TenantOwned
{
    protected static array $tenantColumnCache = [];
    protected static ?string $tenantGlobalScopeName = 'tenant';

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

    public static function bootTenantOwned(): void
    {
        static::addGlobalScope(self::$tenantGlobalScopeName, function ($builder) {
            $model = $builder->getModel();
            if (property_exists($model, 'disableTenantGlobalScope') && $model->disableTenantGlobalScope) {
                return;
            }
            $column = method_exists($model, 'getTenantColumn') ? $model->getTenantColumn() : 'business_id';
            $table = $model->getTable();
            $key = $table.'.'.$column;
            if (!array_key_exists($key, self::$tenantColumnCache)) {
                self::$tenantColumnCache[$key] = Schema::hasColumn($table, $column);
            }
            if (!self::$tenantColumnCache[$key]) {
                return;
            }
            $req = request();
            if (!$req) {
                return;
            }
            $ctx = \App\Services\TenantContext::fromRequest($req);
            $id = $ctx->businessId();
            if ($id) {
                $builder->where($table.'.'.$column, $id);
            }
        });
        static::creating(function ($model) {
            $column = method_exists($model, 'getTenantColumn') ? $model->getTenantColumn() : 'business_id';
            $table = $model->getTable();
            $key = $table.'.'.$column;
            if (!array_key_exists($key, self::$tenantColumnCache)) {
                self::$tenantColumnCache[$key] = Schema::hasColumn($table, $column);
            }
            if (!self::$tenantColumnCache[$key]) {
                return;
            }
            if (empty($model->{$column})) {
                $req = request();
                if (!$req) {
                    return;
                }
                $ctx = TenantContext::fromRequest($req);
                $id = $ctx->businessId();
                if ($id) {
                    $model->{$column} = $id;
                }
            }
        });
    }
}
