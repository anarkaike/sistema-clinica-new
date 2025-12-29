<?php

namespace Database\Factories;

use App\Models\MarketVertical;
use App\Models\MarketVerticalTranslation;
use Illuminate\Database\Eloquent\Factories\Factory;

class MarketVerticalFactory extends Factory
{
    protected $model = MarketVertical::class;

    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'key' => substr(fake()->unique()->slug(), 0, 50),
            'is_active' => fake()->boolean(),
            'created_by' => fake()->randomNumber(),
            'updated_by' => fake()->randomNumber(),
            'deleted_by' => fake()->randomNumber(),
        ];
    }

    public function configure(): static
    {
        return $this->afterCreating(function (MarketVertical $marketVertical): void {
            foreach (['pt_BR', 'en'] as $locale) {
                MarketVerticalTranslation::query()->updateOrCreate(
                    [
                        'item_id' => $marketVertical->market_vertical_id,
                        'locale' => $locale,
                    ],
                    [
                        'name' => $marketVertical->name,
                        'description' => null,
                    ],
                );
            }
        });
    }
}
