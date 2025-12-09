<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{Business};

class BusinessFactory extends Factory
{
    protected $model = Business::class;

    public function definition(): array
    {
        $verticalId = \App\Models\MarketVertical::inRandomOrder()->value('market_vertical_id')
            ?? \App\Models\MarketVertical::factory()->create(['key' => 'estetica', 'name' => 'Estética e Beleza'])->market_vertical_id;

        return [
            'market_vertical_id' => $verticalId,
            'name' => fake()->unique()->company(),
            'plan_id' => null,
            'domain' => fake()->unique()->domainWord(),
            'slug' => fake()->unique()->slug(),
            'colors' => [],
            'images' => [],
            'created_by' => null,
            'updated_by' => null,
            'deleted_by' => null,
        ];
    }
}
