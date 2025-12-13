<?php

namespace App\Repositories\Contracts;

use App\Models\AnamnesisQuestionScope;

interface AnamnesisQuestionScopeRepositoryInterface
{
    public function all();

    public function find($id): ?AnamnesisQuestionScope;

    public function create(array $data): AnamnesisQuestionScope;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
