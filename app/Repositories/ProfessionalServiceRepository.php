<?php

namespace App\Repositories;

use App\Models\ProfessionalService;
use App\Repositories\Contracts\ProfessionalServiceRepositoryInterface;

class ProfessionalServiceRepository implements ProfessionalServiceRepositoryInterface
{
    public function all()
    {
        return ProfessionalService::query()->paginate();
    }

    public function find($id): ?ProfessionalService
    {
        return ProfessionalService::query()->find($id);
    }

    public function create(array $data): ProfessionalService
    {
        return ProfessionalService::create($data);
    }

    public function update($id, array $data): bool
    {
        return ProfessionalService::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return ProfessionalService::query()->whereKey($id)->delete() > 0;
    }
}
