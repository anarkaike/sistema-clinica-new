<?php

namespace Database\Factories;

use App\Models\User;
use App\Models\Business;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class UserFactory extends Factory
{
    protected $model = User::class;

    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'email' => fake()->unique()->safeEmail(),
            'email_verified_at' => null,
            'password' => bcrypt('password123'),
            'remember_token' => Str::random(10),
            'full_name' => fake()->name(),
            'cpf' => null,
            'phone' => fake()->phoneNumber(),
            'birth_date' => fake()->date(),
            'avatar_url' => null,
            'last_login_at' => null,
            'is_active' => true,
            'force_clear_cache' => false,
            'created_by' => null,
            'updated_by' => null,
            'auth_user_id' => null,
            'deleted_by' => null,
            'business_id' => Business::factory(),
        ];
    }

    public function withoutBusiness(): static
    {
        return $this->state(fn (array $attributes) => [
            'business_id' => null,
        ]);
    }
}
