<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{Appointment};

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
            'start_time' => fake()->word(),
            'end_time' => fake()->word(),
            'service_start_time' => fake()->word(),
            'service_end_time' => fake()->word(),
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