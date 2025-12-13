<?php

namespace Database\Factories;

use App\Models\AnamnesisAnswer;
use Illuminate\Database\Eloquent\Factories\Factory;

class AnamnesisAnswerFactory extends Factory
{
    protected $model = AnamnesisAnswer::class;

    public function definition(): array
    {
        return [
            'business_id' => fake()->randomNumber(),
            'user_patient_id' => fake()->randomNumber(),
            'anamnesis_question_id' => fake()->randomNumber(),
            'answer_value' => fake()->word(),
            'created_by' => fake()->randomNumber(),
            'updated_by' => fake()->randomNumber(),
            'deleted_by' => fake()->randomNumber(),
        ];
    }
}
