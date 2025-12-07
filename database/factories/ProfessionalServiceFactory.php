<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{ProfessionalService};

class ProfessionalServiceFactory extends Factory
{
    protected $model = ProfessionalService::class;

    public function definition(): array
    {
        return [
            'service_id' => fake()->randomNumber(),
            'created_by' => fake()->randomNumber(),
        ];
    }
}