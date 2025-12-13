<?php

namespace Database\Factories;

use App\Models\Appointment;
use Illuminate\Database\Eloquent\Factories\Factory;

class AppointmentFactory extends Factory
{
    protected $model = Appointment::class;

    public function definition(): array
    {
        return [
            'user_patient_id' => fake()->randomNumber(),
            'business_id' => fake()->randomNumber(),
            'business_unit_id' => fake()->randomNumber(),
            'user_id' => fake()->randomNumber(),
            'service_id' => fake()->randomNumber(),
            'sale_item_id' => fake()->randomNumber(),
            'start_time' => now(),
            'end_time' => now(),
            'service_start_time' => now(),
            'service_end_time' => now(),
            'status' => fake()->word(),
            'source' => fake()->word(),
            'notes_private' => fake()->word(),
            'notes_public' => fake()->word(),
            'created_by' => fake()->randomNumber(),
            'updated_by' => fake()->randomNumber(),
            'deleted_by' => fake()->randomNumber(),
        ];
    }
}
