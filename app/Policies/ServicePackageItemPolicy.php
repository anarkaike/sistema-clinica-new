<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class ServicePackageItemPolicy
{
    use EnforcesTenantOwnership;

    protected function modelTenantId(\Illuminate\Database\Eloquent\Model $model): ?int
    {
        return $model->servicePackage->business_id ?? null;
    }
}
