<?php

namespace Database\Factories;

use App\Models\ProfessionalService;
use Illuminate\Database\Eloquent\Factories\Factory;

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
