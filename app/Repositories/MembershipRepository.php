<?php

namespace App\Repositories;

use App\Models\Membership;
use App\Repositories\Contracts\MembershipRepositoryInterface;
use Illuminate\Database\Eloquent\Builder;

class MembershipRepository implements MembershipRepositoryInterface
{
    public function all()
    {
        return Membership::query()->paginate();
    }

    public function find($id): ?Membership
    {
        return Membership::query()->find($id);
    }

    public function create(array $data): Membership
    {
        return Membership::create($data);
    }

    public function update($id, array $data): bool
    {
        return Membership::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return Membership::query()->whereKey($id)->delete() > 0;
    }

    public function findByUserId(int $userId): ?Membership
    {
        return Membership::query()
            ->where('user_id', $userId)
            ->orderByDesc('created_at')
            ->first();
    }

    public function query(): Builder
    {
        return Membership::query();
    }
}
