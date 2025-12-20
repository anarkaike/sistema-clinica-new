<?php

namespace App\Repositories\Contracts;

use App\Models\Service;
use Illuminate\Database\Eloquent\Builder;

interface ServiceRepositoryInterface
{
    public function all();

    public function find($id): ?Service;

    public function create(array $data): Service;

    public function update($id, array $data): bool;

    public function delete($id): bool;

    public function query(): Builder;
}
