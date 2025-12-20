<?php

namespace App\Repositories;

use App\Models\Service;
use App\Repositories\Contracts\ServiceRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Carbon;

class ServiceRepository implements ServiceRepositoryInterface
{
    protected ?Builder $query = null;

    protected function getQuery(): Builder
    {
        if ($this->query === null) {
            $this->query = Service::query();
        }

        return $this->query;
    }

    protected function resetQuery(): void
    {
        $this->query = null;
    }

    public function all()
    {
        return Service::query()->paginate();
    }

    public function find($id): ?Service
    {
        return Service::query()->find($id);
    }

    public function create(array $data): Service
    {
        return Service::create($data);
    }

    public function update($id, array $data): bool
    {
        return Service::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return Service::query()->whereKey($id)->delete() > 0;
    }

    public function query(): Builder
    {
        return $this->getQuery();
    }

    public function forBusiness(int $businessId): self
    {
        $this->query = $this->getQuery()->forBusiness($businessId);

        return $this;
    }

    public function search(?string $term): self
    {
        $this->query = $this->getQuery()->search($term);

        return $this;
    }

    public function paginate(?int $perPage = null): LengthAwarePaginator
    {
        $perPage = $perPage ?? 15;
        $result = $this->getQuery()->paginate($perPage);
        $this->resetQuery();

        return $result;
    }

    public function get(): Collection
    {
        $result = $this->getQuery()->get();
        $this->resetQuery();

        return $result;
    }

    public function changedSince(?Carbon $since): self
    {
        $this->query = $this->getQuery()->changedSince($since);

        return $this;
    }

    public function excludeIds(array $ids): self
    {
        $this->query = $this->getQuery()->excludeIds($ids);

        return $this;
    }

    public function onlyDeleted(): self
    {
        $this->query = $this->getQuery()->onlyDeleted();

        return $this;
    }
}
