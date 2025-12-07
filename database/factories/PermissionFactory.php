<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{Permission};

class PermissionFactory extends Factory
{
    protected $model = Permission::class;

    public function definition(): array
    {
        return [
            'permission_name' => fake()->word(),
            'slug' => fake()->word(),
            'description' => fake()->word(),
        ];
    }
}