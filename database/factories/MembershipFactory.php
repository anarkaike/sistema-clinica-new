<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{Membership};

class MembershipFactory extends Factory
{
    protected $model = Membership::class;

    public function definition(): array
    {
        return [
            'user_id' => fake()->randomNumber(),
            'business_id' => fake()->randomNumber(),
            'business_unit_id' => fake()->randomNumber(),
            'role_id' => fake()->randomNumber(),
            'status' => fake()->word(),
        ];
    }
}