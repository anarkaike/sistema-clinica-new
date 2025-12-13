<?php

namespace App\Repositories;

use App\Models\AnamnesisQuestionScope;
use App\Repositories\Contracts\AnamnesisQuestionScopeRepositoryInterface;

class AnamnesisQuestionScopeRepository implements AnamnesisQuestionScopeRepositoryInterface
{
    public function all()
    {
        return AnamnesisQuestionScope::query()->paginate();
    }

    public function find($id): ?AnamnesisQuestionScope
    {
        return AnamnesisQuestionScope::query()->find($id);
    }

    public function create(array $data): AnamnesisQuestionScope
    {
        return AnamnesisQuestionScope::create($data);
    }

    public function update($id, array $data): bool
    {
        return AnamnesisQuestionScope::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return AnamnesisQuestionScope::query()->whereKey($id)->delete() > 0;
    }
}
