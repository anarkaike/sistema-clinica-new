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
            'business_id' => \App\Models\Business::factory(),
            'business_unit_id' => \App\Models\BusinessUnit::factory(),
            'appointment_id' => null,
            'user_patient_id' => \App\Models\UserPatient::factory(),
            'rating' => fake()->randomNumber(),
            'comment' => fake()->word(),
            'created_by' => fake()->randomNumber(),
            'updated_by' => fake()->randomNumber(),
            'deleted_by' => fake()->randomNumber(),
        ];
    }
}
