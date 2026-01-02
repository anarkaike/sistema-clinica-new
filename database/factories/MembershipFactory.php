<?php

namespace Database\Factories;

use App\Models\Membership;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class MembershipFactory extends Factory
{
    protected $model = Membership::class;

    public function definition(): array
    {
        return [
            'user_id' => \App\Models\User::factory()->create()->id,
            'business_id' => \App\Models\Business::factory()->create()->business_id,
            'business_unit_id' => \App\Models\BusinessUnit::factory()->create()->business_unit_id,
            'role_id' => \App\Models\Role::factory()->create()->role_id,
            'status' => fake()->randomElement(['active', 'inactive', 'pending']),
        ];
    }
}
