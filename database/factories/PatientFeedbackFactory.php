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
            'rating' => fake()->numberBetween(1, 5),
            'nps_score' => fake()->numberBetween(0, 10),
            'comment' => fake()->sentence(),
            'is_complaint' => false,
            'created_by' => null,
            'updated_by' => null,
            'deleted_by' => null,
        ];
    }
}
