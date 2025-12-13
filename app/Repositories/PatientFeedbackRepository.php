<?php

namespace App\Repositories;

use App\Models\PatientFeedback;
use App\Repositories\Contracts\PatientFeedbackRepositoryInterface;

class PatientFeedbackRepository implements PatientFeedbackRepositoryInterface
{
    public function all()
    {
        return PatientFeedback::query()->paginate();
    }

    public function find($id): ?PatientFeedback
    {
        return PatientFeedback::query()->find($id);
    }

    public function create(array $data): PatientFeedback
    {
        return PatientFeedback::create($data);
    }

    public function update($id, array $data): bool
    {
        return PatientFeedback::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return PatientFeedback::query()->whereKey($id)->delete() > 0;
    }
}
