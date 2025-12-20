<?php

namespace App\Repositories\Contracts;

use App\Models\Service;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

interface ServiceRepositoryInterface
{
    public function all(): LengthAwarePaginator;

    public function find($id): ?Service;

    public function create(array $data): Service;

    public function update($id, array $data): bool;

    public function delete($id): bool;

    public function query(): Builder;

    public function forBusiness(int $businessId): self;

    public function search(?string $term): self;

    public function paginate(?int $perPage = null): LengthAwarePaginator;

    public function get(): Collection;

    public function changedSince(?\Illuminate\Support\Carbon $since): self;

    public function excludeIds(array $ids): self;

    public function onlyDeleted(): self;
}
