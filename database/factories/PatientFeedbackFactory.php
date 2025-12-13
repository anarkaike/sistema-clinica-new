<?php

namespace Database\Factories;

use App\Models\PatientFeedback;
use Illuminate\Database\Eloquent\Factories\Factory;

class PatientFeedbackFactory extends Factory
{
    protected $model = PatientFeedback::class;

    public function definition(): array
    {
        return [
            'business_id' => fake()->randomNumber(),
            'business_unit_id' => fake()->randomNumber(),
            'appointment_id' => fake()->randomNumber(),
            'user_patient_id' => fake()->randomNumber(),
            'rating' => fake()->randomNumber(),
            'comment' => fake()->word(),
            'created_by' => fake()->randomNumber(),
            'updated_by' => fake()->randomNumber(),
            'deleted_by' => fake()->randomNumber(),
        ];
    }
}
