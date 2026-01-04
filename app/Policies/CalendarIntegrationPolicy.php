<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class CalendarIntegrationPolicy
{
    use EnforcesTenantOwnership;

    public function update(\App\Models\User $user, \Illuminate\Database\Eloquent\Model $model): bool
    {
        \Illuminate\Support\Facades\Log::info('CalendarIntegrationPolicy::update explicit log', [
            'user_id' => $user->id,
            'model_id' => $model->getKey(),
        ]);
        return $this->owns($user, $model);
    }
}
