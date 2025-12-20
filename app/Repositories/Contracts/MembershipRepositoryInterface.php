<?php

namespace App\Repositories\Contracts;

use App\Models\Membership;
use Illuminate\Database\Eloquent\Builder;

interface MembershipRepositoryInterface
{
    public function all();

    public function find($id): ?Membership;

    public function create(array $data): Membership;

    public function update($id, array $data): bool;

    public function delete($id): bool;

    public function findByUserId(int $userId): ?Membership;

    public function query(): Builder;
}
