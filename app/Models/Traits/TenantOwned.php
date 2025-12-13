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
