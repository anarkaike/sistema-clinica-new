<?php

namespace App\Repositories\Contracts;

use App\Models\User;
use Illuminate\Database\Eloquent\Builder;

interface UserRepositoryInterface
{
    public function all();

    public function find($id): ?User;

    public function create(array $data): User;

    public function update($id, array $data): bool;

    public function delete($id): bool;

    public function findByEmail(string $email): ?User;

    public function query(): Builder;
}
