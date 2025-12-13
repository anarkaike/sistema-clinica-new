<?php

namespace App\Repositories\Contracts;

use App\Models\ProfessionalService;

interface ProfessionalServiceRepositoryInterface
{
    public function all();

    public function find($id): ?ProfessionalService;

    public function create(array $data): ProfessionalService;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
