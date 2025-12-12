<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{Role};

class RoleFactory extends Factory
{
    protected $model = Role::class;

    public function definition(): array
    {
        return [
            'role_name' => fake()->word(),
            'slug' => fake()->unique()->slug(),
            'description' => fake()->sentence(3),
        ];
    }
}
