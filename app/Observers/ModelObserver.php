<?php

namespace App\Observers;

use App\Events\ModelChanged;
use App\Services\TenantContext;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class ModelObserver
{
    public function created(Model $model): void
    {
        [$requestId, $tenantId, $userId] = $this->context();
        ModelChanged::dispatch(get_class($model), 'created', $model, $requestId, $tenantId, $userId);
    }

    public function updated(Model $model): void
    {
        [$requestId, $tenantId, $userId] = $this->context();
        ModelChanged::dispatch(get_class($model), 'updated', $model, $requestId, $tenantId, $userId);
    }

    public function deleted(Model $model): void
    {
        [$requestId, $tenantId, $userId] = $this->context();
        ModelChanged::dispatch(get_class($model), 'deleted', $model, $requestId, $tenantId, $userId);
    }

    protected function context(): array
    {
        $req = request();
        $requestId = $req ? (string) ($req->header('X-Request-Id') ?: Str::uuid()->toString()) : null;
        $tenantId = null;
        if ($req) {
            $tenant = TenantContext::fromRequest($req);
            $tenantId = $tenant->businessId();
        }
        $userId = $req && $req->user() ? $req->user()->id : null;

        return [$requestId, $tenantId, $userId];
    }
}
