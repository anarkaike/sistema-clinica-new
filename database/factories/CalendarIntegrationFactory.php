<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{CalendarIntegration};

class CalendarIntegrationFactory extends Factory
{
    protected $model = CalendarIntegration::class;

    public function definition(): array
    {
        return [
            'business_id' => fake()->randomNumber(),
            'business_unit_id' => fake()->randomNumber(),
            'user_id' => fake()->randomNumber(),
            'integration_type' => fake()->word(),
            'provider' => fake()->word(),
            'access_token' => fake()->word(),
            'refresh_token' => fake()->word(),
            'token_expiry' => fake()->word(),
            'calendar_id' => fake()->word(),
            'last_sync_status' => fake()->word(),
            'last_sync_error' => fake()->word(),
            'is_active' => fake()->boolean(),
            'created_by' => fake()->randomNumber(),
            'updated_by' => fake()->randomNumber(),
            'deleted_by' => fake()->randomNumber(),
        ];
    }
}