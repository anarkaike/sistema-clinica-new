<?php

namespace App\Services;

use Illuminate\Contracts\Container\Container;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Carbon;
use App\Services\TenantContext;
use function class_basename;

class SyncService
{
    protected TenantContext $tenantContext;
    protected Container $app;

    public function __construct(
        TenantContext $tenantContext,
        Container $app
    ) {
        $this->tenantContext = $tenantContext;
        $this->app = $app;
    }

    /**
     * Executa sincronização incremental para uma entidade
     *
     * @param string $modelClass Classe do Model
     * @param int $businessId ID do negócio
     * @param Carbon|null $since Data a partir da qual buscar mudanças
     * @param array $excludeIds IDs a excluir
     * @param array $deletedSelect Colunas para select de deletados
     * @param string|null $resourceClass Classe do Resource para transformação
     * @return array Dados de sincronização
     */
    public function sync(
        string $modelClass,
        int $businessId,
        ?Carbon $since,
        array $excludeIds,
        array $deletedSelect,
        ?string $resourceClass = null
    ): array {
        // Buscar registros alterados
        $repo = $this->resolveRepository($modelClass);
        $baseQuery = $repo ? $repo->query() : $modelClass::query();

        $changedQuery = $this->buildChangedQuery($baseQuery, $businessId, $since, $excludeIds);
        $changed = $this->getChangedData($changedQuery, $resourceClass);

        // Buscar registros deletados
        $deletedQuery = $this->buildDeletedQuery($baseQuery, $modelClass, $businessId, $since, $deletedSelect);
        $deleted = $deletedQuery->get();

        return [
            'changed' => $changed,
            'deleted' => $deleted,
            'serverTime' => Carbon::now()->toIso8601String(),
        ];
    }

    /**
     * Constrói query para registros alterados
     */
    protected function buildChangedQuery(Builder $baseQuery, int $businessId, ?Carbon $since, array $excludeIds): Builder
    {
        return $baseQuery->forBusiness($businessId)
            ->changedSince($since)
            ->excludeIds($excludeIds);
    }

    /**
     * Constrói query para registros deletados
     */
    protected function buildDeletedQuery(Builder $baseQuery, string $modelClass, int $businessId, ?Carbon $since, array $deletedSelect): Builder
    {
        $query = $baseQuery->getModel()::query()
            ->select($deletedSelect)
            ->forBusiness($businessId)
            ->onlyDeleted();

        if ($since) {
            $table = (new $modelClass)->getTable();
            $query->where($table.'.deleted_at', '>=', $since);
        }

        return $query;
    }

    /**
     * Obtém dados alterados, aplicando Resource se necessário
     */
    protected function getChangedData(Builder $query, ?string $resourceClass)
    {
        $data = $query->get();

        if ($resourceClass) {
            return $resourceClass::collection($data);
        }

        return $data;
    }

    /**
     * Método auxiliar para Controllers manterem compatibilidade
     * @deprecated Use sync() diretamente
     */
    public function performSync(string $modelClass, int $businessId, $since, array $excludeIds, array $deletedSelect, ?string $resourceClass = null)
    {
        $sinceCarbon = $since ? Carbon::parse($since) : null;
        return $this->sync($modelClass, $businessId, $sinceCarbon, $excludeIds, $deletedSelect, $resourceClass);
    }

    /**
     * Resolve o repository a partir da classe do Model.
     * Retorna null se não houver binding explícito.
     */
    protected function resolveRepository(string $modelClass)
    {
        $map = [
            \App\Models\Appointment::class => \App\Repositories\Contracts\AppointmentRepositoryInterface::class,
            \App\Models\Membership::class => \App\Repositories\Contracts\MembershipRepositoryInterface::class,
            \App\Models\Role::class => \App\Repositories\Contracts\RoleRepositoryInterface::class,
            \App\Models\User::class => \App\Repositories\Contracts\UserRepositoryInterface::class,
            \App\Models\Service::class => \App\Repositories\Contracts\ServiceRepositoryInterface::class,
            \App\Models\BusinessUnit::class => \App\Repositories\Contracts\BusinessUnitRepositoryInterface::class,
            \App\Models\Transaction::class => \App\Repositories\Contracts\TransactionRepositoryInterface::class,
            \App\Models\Sale::class => \App\Repositories\Contracts\SaleRepositoryInterface::class,
            \App\Models\Patient::class => \App\Repositories\Contracts\UserPatientRepositoryInterface::class,
        ];

        if (! isset($map[$modelClass])) {
            return null;
        }

        return $this->app->make($map[$modelClass]);
    }
}
