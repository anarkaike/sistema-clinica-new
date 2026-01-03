<?php

namespace Database\Factories;

use App\Models\MarketVertical;
use App\Models\MarketVerticalTranslation;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\Schema;

class MarketVerticalFactory extends Factory
{
    protected $model = MarketVertical::class;

    public function definition(): array
    {
        return [
            'name' => fake()->unique()->name(),
            'key' => substr(fake()->unique()->slug(), 0, 50),
            'is_active' => fake()->boolean(),
            'created_by' => fake()->randomNumber(),
            'updated_by' => fake()->randomNumber(),
            'deleted_by' => fake()->randomNumber(),
        ];
    }

    // public function configure(): static
    // {
    //     return $this->afterCreating(function (MarketVertical $marketVertical): void {
    //         if (! Schema::hasTable('market_vertical_translations')) {
    //             return;
    //         }

    //         $itemId = $marketVertical->getKey() ?? $marketVertical->market_vertical_id;

    //         if (! $itemId) {
    //             $marketVertical->refresh();
    //             $itemId = $marketVertical->getKey() ?? $marketVertical->market_vertical_id;
    //         }

    //         if (! $itemId) {
    //             return;
    //         }

    //         foreach (['pt_BR', 'en'] as $locale) {
    //             MarketVerticalTranslation::query()->firstOrCreate(
    //                 [
    //                     'item_id' => $itemId,
    //                     'locale' => $locale,
    //                 ],
    //                 [
    //                     'name' => $marketVertical->name,
    //                     'description' => null,
    //                 ],
    //             );
    //         }
    //     });
    // }
}
