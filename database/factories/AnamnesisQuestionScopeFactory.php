<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{AnamnesisQuestionScope};

class AnamnesisQuestionScopeFactory extends Factory
{
    protected $model = AnamnesisQuestionScope::class;

    public function definition(): array
    {
        return [
            'question_id' => fake()->randomNumber(),
            'business_id' => fake()->randomNumber(),
            'business_unit_id' => fake()->randomNumber(),
            'question_text_custom' => fake()->word(),
            'options_custom' => [],
            'is_required_custom' => fake()->boolean(),
            'display_order' => fake()->randomNumber(),
            'is_active' => fake()->boolean(),
            'question_type_custom' => fake()->word(),
        ];
    }
}