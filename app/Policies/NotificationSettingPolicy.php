<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Log;

class NotificationSettingPolicy
{
    use EnforcesTenantOwnership;

    public function before($user, $ability)
    {
        Log::info('NotificationSettingPolicy::before', ['user' => $user->id, 'ability' => $ability]);
    }

    public function update(User $user, Model $model): bool
    {
        $userBiz = $this->userBusinessId($user);
        $modelBiz = $this->modelTenantId($model);
        $owns = $this->owns($user, $model);
        
        Log::info('NotificationSettingPolicy::update', [
            'user_id' => $user->id,
            'user_biz' => $userBiz,
            'model_id' => $model->getKey(),
            'model_biz' => $modelBiz,
            'owns' => $owns
        ]);

        return $owns;
    }
}
