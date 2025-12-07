<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{AnamnesisQuestion};

class AnamnesisQuestionFactory extends Factory
{
    protected $model = AnamnesisQuestion::class;

    public function definition(): array
    {
        return [
            'market_vertical_id' => fake()->randomNumber(),
            'created_by_business_id' => fake()->randomNumber(),
            'created_by_business_unit_id' => fake()->randomNumber(),
            'question_text' => fake()->word(),
            'question_type' => fake()->word(),
            'options' => [],
            'display_order' => fake()->randomNumber(),
            'is_required' => fake()->boolean(),
            'is_active' => fake()->boolean(),
            'created_by' => fake()->randomNumber(),
            'updated_by' => fake()->randomNumber(),
            'deleted_by' => fake()->randomNumber(),
        ];
    }
}