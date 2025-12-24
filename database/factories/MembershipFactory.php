<?php

namespace Database\Factories;

use App\Models\Membership;
use Illuminate\Database\Eloquent\Factories\Factory;

class MembershipFactory extends Factory
{
    protected $model = Membership::class;

    public function definition(): array
    {
        return [
            'user_id' => \App\Models\User::factory(),
            'business_id' => $businessId = \App\Models\Business::factory(),
            'business_unit_id' => \App\Models\BusinessUnit::factory(['business_id' => $businessId]),
            'role_id' => \App\Models\Role::factory(),
            'status' => fake()->randomElement(['active', 'inactive', 'pending']),
        ];
    }
}
