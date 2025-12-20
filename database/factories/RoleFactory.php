<?php

namespace Database\Factories;

use App\Models\Role;
use Illuminate\Database\Eloquent\Factories\Factory;

class RoleFactory extends Factory
{
    protected $model = Role::class;

    public function definition(): array
    {
        return [
            'role_name' => fake()->word(),
            'slug' => fake()->unique()->slug(),
            'description' => fake()->sentence(3),
            'is_admin_saas' => false,
        ];
    }
}
