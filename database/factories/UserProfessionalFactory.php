<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{UserProfessional};

class UserProfessionalFactory extends Factory
{
    protected $model = UserProfessional::class;

    public function definition(): array
    {
        return [
            'user_id' => fake()->randomNumber(),
            'bio' => fake()->word(),
            'specialization' => fake()->word(),
            'license_number' => fake()->word(),
        ];
    }
}