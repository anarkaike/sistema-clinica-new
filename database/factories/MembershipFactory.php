<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{Membership};

class MembershipFactory extends Factory
{
    protected $model = Membership::class;

    public function definition(): array
    {
        $userId = \App\Models\User::inRandomOrder()->value('id');
        $businessId = \App\Models\Business::inRandomOrder()->value('business_id');
        $businessUnitId = \App\Models\BusinessUnit::inRandomOrder()->value('business_unit_id');
        $roleId = \App\Models\Role::inRandomOrder()->value('role_id');
        $statusId = \App\Models\Lookup::where('type', 'status')->where('value', 'active')->value('lookup_id');

        return [
            'user_id' => $userId,
            'business_id' => $businessId,
            'business_unit_id' => $businessUnitId,
            'role_id' => $roleId,
            'status_lookup_id' => $statusId,
        ];
    }
}
