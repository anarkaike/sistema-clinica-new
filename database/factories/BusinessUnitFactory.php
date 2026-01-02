<?php

namespace Database\Factories;

use App\Models\Business;
use App\Models\BusinessUnit;
use Illuminate\Database\Eloquent\Factories\Factory;

class BusinessUnitFactory extends Factory
{
    protected $model = BusinessUnit::class;

    public function definition(): array
    {
        return [
            'business_id' => function () {
                // Se um business_id for fornecido ao factory, use-o
                // Senão, crie um novo business
                if ($this->has('business_id')) {
                    return $this->input('business_id');
                }
                return Business::factory()->create()->business_id;
            },
            'name' => fake()->name(),
            'email' => fake()->unique()->safeEmail(),
            'phone' => fake()->phoneNumber(),
            'address' => fake()->sentence(3),
            'timezone' => 'America/Sao_Paulo',
            'opening_time' => fake()->time('H:i'),
            'closing_time' => fake()->time('H:i'),
            'currency' => 'BRL',
            'tax_rate' => fake()->randomFloat(2, 0, 1000),
            'created_by' => fake()->randomNumber(),
            'updated_by' => fake()->randomNumber(),
            'deleted_by' => fake()->randomNumber(),
        ];
    }
}
