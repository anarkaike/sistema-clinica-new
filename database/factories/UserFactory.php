<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{User};

class UserFactory extends Factory
{
    protected $model = User::class;

    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'email' => fake()->safeEmail(),
            'email_verified_at' => fake()->word(),
            'password' => fake()->word(),
            'remember_token' => fake()->word(),
            'full_name' => fake()->word(),
            'cpf' => fake()->word(),
            'phone' => fake()->phoneNumber(),
            'birth_date' => fake()->word(),
            'avatar_url' => fake()->word(),
            'last_login_at' => fake()->word(),
            'is_active' => fake()->boolean(),
            'force_clear_cache' => fake()->boolean(),
            'created_by' => fake()->randomNumber(),
            'updated_by' => fake()->randomNumber(),
            'auth_user_id' => fake()->word(),
            'deleted_by' => fake()->randomNumber(),
        ];
    }
}