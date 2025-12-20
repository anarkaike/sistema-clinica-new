<?php

namespace App\Repositories\Contracts;

use App\Models\UserPatient;
use Illuminate\Database\Eloquent\Builder;

interface UserPatientRepositoryInterface
{
    public function all();

    public function find($id): ?UserPatient;

    public function create(array $data): UserPatient;

    public function update($id, array $data): bool;

    public function delete($id): bool;

    public function query(): Builder;
}
