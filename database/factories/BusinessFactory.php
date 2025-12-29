<?php

namespace Database\Factories;

use App\Models\Business;
use App\Models\MarketVertical;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class BusinessFactory extends Factory
{
    protected $model = Business::class;

    public function definition(): array
    {
        $verticalId = MarketVertical::query()->inRandomOrder()->value('market_vertical_id');

        if (! $verticalId) {
            $verticalId = MarketVertical::factory()->create()->market_vertical_id;
        }

        $domainBase = Str::slug(fake()->unique()->domainWord());

        return [
            'market_vertical_id' => $verticalId,
            'name' => fake()->unique()->company(),
            'plan_id' => null,
            'domain' => Str::limit($domainBase.'-'.Str::random(6), 60, ''),
            'slug' => Str::slug(fake()->unique()->company()).'-'.Str::lower(Str::random(4)),
            'colors' => [],
            'images' => [],
            'created_by' => null,
            'updated_by' => null,
            'deleted_by' => null,
        ];
    }
}
