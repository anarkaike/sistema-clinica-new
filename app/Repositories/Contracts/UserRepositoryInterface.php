<?php

namespace App\Repositories\Contracts;

use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

interface UserRepositoryInterface
{
    public function all(): LengthAwarePaginator;

    public function find($id): ?User;

    public function create(array $data): User;

    public function update($id, array $data): bool;

    public function delete($id): bool;

    public function findByEmail(string $email): ?User;

    public function query(): Builder;

    public function forBusiness(int $businessId): self;

    public function search(?string $term): self;

    public function paginate(?int $perPage = null): LengthAwarePaginator;

    public function get(): Collection;

    public function changedSince(?\Illuminate\Support\Carbon $since): self;

    public function excludeIds(array $ids): self;

    public function onlyDeleted(): self;

}
