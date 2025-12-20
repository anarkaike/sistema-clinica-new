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

    protected function newQuery(): Builder
    {
        return Service::query();
    }

    public function all(): LengthAwarePaginator
    {
        return $this->newQuery()->paginate();
    }

    public function find($id): ?Service
    {
        return $this->newQuery()->find($id);
    }

    public function create(array $data): Service
    {
        return Service::create($data);
    }

    public function update($id, array $data): bool
    {
        return $this->newQuery()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return $this->newQuery()->whereKey($id)->delete() > 0;
    }

    public function forBusiness(int $businessId): self
    {
        if (!isset($this->query)) {
            $this->query = $this->newQuery();
        }
        $this->query->forBusiness($businessId);

        return $this;
    }

    public function search(?string $term): self
    {
        if (!isset($this->query)) {
            $this->query = $this->newQuery();
        }
        if ($term) {
            $this->query->search($term);
        }

        return $this;
    }

    public function paginate(?int $perPage = null): LengthAwarePaginator
    {
        $query = $this->query ?? $this->newQuery();
        $result = $query->paginate($perPage);
        $this->query = null;

        return $result;
    }

    public function get(): Collection
    {
        $query = $this->query ?? $this->newQuery();
        $result = $query->get();
        $this->query = null;

        return $result;
    }

    public function changedSince(?Carbon $since): self
    {
        if (!isset($this->query)) {
            $this->query = $this->newQuery();
        }
        if ($since) {
            $this->query->changedSince($since);
        }

        return $this;
    }

    public function excludeIds(array $ids): self
    {
        if (!isset($this->query)) {
            $this->query = $this->newQuery();
        }
        if (!empty($ids)) {
            $this->query->excludeIds($ids);
        }

        return $this;
    }

    public function onlyDeleted(): self
    {
        if (!isset($this->query)) {
            $this->query = $this->newQuery();
        }
        $this->query->onlyDeleted();

        return $this;
    }

    public function query(): Builder
    {
        return Service::query();
    }
}
