<?php

namespace App\Services;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Carbon;
use App\Services\TenantContext;

class SyncService
{
    protected TenantContext $tenantContext;

    public function __construct(TenantContext $tenantContext)
    {
        $this->tenantContext = $tenantContext;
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
        $changedQuery = $this->buildChangedQuery($modelClass, $businessId, $since, $excludeIds);
        $changed = $this->getChangedData($changedQuery, $resourceClass);

        // Buscar registros deletados
        $deletedQuery = $this->buildDeletedQuery($modelClass, $businessId, $since, $deletedSelect);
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
    protected function buildChangedQuery(string $modelClass, int $businessId, ?Carbon $since, array $excludeIds): Builder
    {
        return $modelClass::query()
            ->forBusiness($businessId)
            ->changedSince($since)
            ->excludeIds($excludeIds);
    }

    /**
     * Constrói query para registros deletados
     */
    protected function buildDeletedQuery(string $modelClass, int $businessId, ?Carbon $since, array $deletedSelect): Builder
    {
        $query = $modelClass::query()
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
}
