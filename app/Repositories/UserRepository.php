<?php

namespace App\Repositories;

use App\Models\User;
use App\Repositories\Contracts\UserRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Carbon;

class UserRepository implements UserRepositoryInterface
{
    protected ?Builder $query = null;

    protected function getQuery(): Builder
    {
        if ($this->query === null) {
            $this->query = User::query();
        }

        return $this->query;
    }

    protected function resetQuery(): void
    {
        $this->query = null;
    }

    public function all()
    {
        return User::query()->paginate();
    }

    public function find($id): ?User
    {
        return User::query()->find($id);
    }

    public function create(array $data): User
    {
        return User::create($data);
    }

    public function update($id, array $data): bool
    {
        return User::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return User::query()->whereKey($id)->delete() > 0;
    }

    public function findByEmail(string $email): ?User
    {
        return User::query()->where('email', $email)->first();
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
