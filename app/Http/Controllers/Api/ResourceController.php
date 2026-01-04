<?php

namespace App\Http\Controllers\Api;

use App\Http\Traits\ApiResponseTrait;
use App\Services\TenantContext;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Schema;
use Orion\Http\Controllers\Controller;

class ResourceController extends Controller
{
    use ApiResponseTrait;

    protected static array $columnCache = [];

    protected function buildFetchQueryBase(\Orion\Http\Requests\Request $request, array $requestedRelations): Builder
    {
        $query = $this->queryBuilder->buildQuery($this->newModelQuery(), $request);
        if (! $this->businessFilterEnabled()) {
            return $query;
        }

        $businessId = $this->businessIdFromContext($request);
        if (! $businessId) {
            return $query;
        }

        $model = $this->resolveModel();

        $scope = $this->businessScopeMethod();
        $eloquentScopeMethod = $scope ? ('scope'.ucfirst($scope)) : null;
        if ($scope && $eloquentScopeMethod && method_exists($model, $eloquentScopeMethod)) {
            return $query->{$scope}($businessId);
        }

        $table = $model->getTable();
        foreach ($this->businessColumnCandidates() as $column) {
            if ($this->tableHasColumnCached($table, $column)) {
                return $query->where($table.'.'.$column, $businessId);
            }
        }

        return $query;
    }

    protected function runFetchQuery(\Orion\Http\Requests\Request $request, Builder $query, $key): Model
    {
        Log::info('ResourceController::runFetchQuery.before', [
            'controller' => static::class,
            'request_path' => $request->path(),
            'request_method' => $request->method(),
            'x_business_id_header' => $request->header('X-Business-Id'),
            'x_business_slug_header' => $request->header('X-Business-Slug'),
            'tenant_context_business_id' => \App\Services\TenantContext::fromRequest($request)->businessId(),
            'resolved_key' => $key,
        ]);

        $model = parent::runFetchQuery($request, $query, $key);

        Log::info('ResourceController::runFetchQuery.after', [
            'controller' => static::class,
            'resolved_key' => $model?->{$model?->getKeyName() ?? 'id'},
            'model_class' => get_class($model),
            'model_business_id' => $model->business_id ?? null,
        ]);

        return $model;
    }

    public function update(\Orion\Http\Requests\Request $request, ...$args)
    {
        $key = $this->keyResolver->resolveStandardOperationKey($request, $args);

        Log::info('ResourceController::update.before', [
            'controller' => static::class,
            'request_path' => $request->path(),
            'request_method' => $request->method(),
            'x_business_id_header' => $request->header('X-Business-Id'),
            'x_business_slug_header' => $request->header('X-Business-Slug'),
            'tenant_context_business_id' => \App\Services\TenantContext::fromRequest($request)->businessId(),
            'resolved_key' => $key,
        ]);

        $response = parent::update($request, ...$args);

        Log::info('ResourceController::update.after', [
            'controller' => static::class,
            'resolved_key' => $key,
            'response_status' => method_exists($response, 'getStatusCode') ? $response->getStatusCode() : null,
        ]);

        return $response;
    }

    protected function beforeShow(\Orion\Http\Requests\Request $request, $key)
    {
        Log::info('ResourceController::beforeShow', [
            'controller' => static::class,
            'request_path' => $request->path(),
            'request_method' => $request->method(),
            'x_business_id_header' => $request->header('X-Business-Id'),
            'x_business_slug_header' => $request->header('X-Business-Slug'),
            'tenant_context_business_id' => \App\Services\TenantContext::fromRequest($request)->businessId(),
            'resolved_key' => $key,
        ]);

        return parent::beforeShow($request, $key);
    }

    protected function runShowFetchQuery(\Orion\Http\Requests\Request $request, Builder $query, $key): Model
    {
        Log::info('ResourceController::runShowFetchQuery.before', [
            'controller' => static::class,
            'request_path' => $request->path(),
            'request_method' => $request->method(),
            'x_business_id_header' => $request->header('X-Business-Id'),
            'x_business_slug_header' => $request->header('X-Business-Slug'),
            'tenant_context_business_id' => \App\Services\TenantContext::fromRequest($request)->businessId(),
            'resolved_key' => $key,
        ]);

        $model = parent::runShowFetchQuery($request, $query, $key);

        Log::info('ResourceController::runShowFetchQuery.after', [
            'controller' => static::class,
            'resolved_key' => $model?->{$model?->getKeyName() ?? 'id'},
            'model_class' => get_class($model),
            'model_business_id' => $model->business_id ?? null,
        ]);

        return $model;
    }

    protected function businessFilterEnabled(): bool
    {
        return true;
    }

    protected function businessScopeMethod(): ?string
    {
        return 'forBusiness';
    }

    protected function businessColumnCandidates(): array
    {
        return ['business_id', 'created_by_business_id'];
    }

    protected function resolveModel(): Model
    {
        $class = $this->model;

        return new $class;
    }

    protected function businessIdFromContext(\Orion\Http\Requests\Request $request): ?int
    {
        $ctx = TenantContext::fromRequest($request);

        return $ctx->businessId();
    }

    protected function tableHasColumnCached(string $table, string $column): bool
    {
        $key = $table.'.'.$column;
        if (! array_key_exists($key, self::$columnCache)) {
            self::$columnCache[$key] = Schema::hasColumn($table, $column);
        }

        return (bool) self::$columnCache[$key];
    }

    /**
     * Sobrescreve newModelQuery do Orion para aplicar filtro de business_id
     * em todas as queries, incluindo show e update (não apenas index).
     * Isso garante que a autorização funcione corretamente.
     */
    public function newModelQuery(): Builder
    {
        $query = parent::newModelQuery();

        if (! $this->businessFilterEnabled()) {
            return $query;
        }

        // Tenta obter business_id do contexto atual (request)
        try {
            $request = request();
            if ($request) {
                // Tenta obter business_id diretamente do TenantContext
                $ctx = \App\Services\TenantContext::fromRequest($request);
                $businessId = $ctx->businessId();

                if ($businessId) {
                    $model = $this->resolveModel();
                    $scope = $this->businessScopeMethod();
                    $eloquentScopeMethod = $scope ? ('scope'.ucfirst($scope)) : null;

                    if ($scope && $eloquentScopeMethod && method_exists($model, $eloquentScopeMethod)) {
                        return $query->{$scope}($businessId);
                    }

                    $table = $model->getTable();
                    foreach ($this->businessColumnCandidates() as $column) {
                        if ($this->tableHasColumnCached($table, $column)) {
                            return $query->where($table.'.'.$column, $businessId);
                        }
                    }
                }
            }
        } catch (\Throwable $e) {
            // Se não conseguir obter o contexto, retorna query sem filtro
            // (pode acontecer em testes ou contextos especiais)
        }

        return $query;
    }
}
