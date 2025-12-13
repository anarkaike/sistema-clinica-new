<?php

namespace App\Repositories\Contracts;

use App\Models\PatientFeedback;

interface PatientFeedbackRepositoryInterface
{
    public function all();

    public function find($id): ?PatientFeedback;

    public function create(array $data): PatientFeedback;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
