<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{AppointmentIntegration};

class AppointmentIntegrationFactory extends Factory
{
    protected $model = AppointmentIntegration::class;

    public function definition(): array
    {
        return [
            'business_id' => fake()->randomNumber(),
            'business_unit_id' => fake()->randomNumber(),
            'appointment_id' => fake()->randomNumber(),
            'calendar_integration_id' => fake()->randomNumber(),
            'external_event_id' => fake()->word(),
            'created_by' => fake()->randomNumber(),
            'updated_by' => fake()->randomNumber(),
            'deleted_by' => fake()->randomNumber(),
        ];
    }
}