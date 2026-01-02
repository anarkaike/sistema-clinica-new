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

        $uniqueToken = Str::uuid()->toString();
        $name = fake()->company().' '.$uniqueToken;
        $domainBase = Str::slug($name);

        return [
            'market_vertical_id' => $verticalId,
            'name' => $name,
            'plan_id' => null,
            'domain' => Str::limit($domainBase.'-'.Str::lower(Str::random(6)), 60, ''),
            'slug' => Str::limit($domainBase.'-'.Str::lower(Str::random(6)), 100, ''),
            'colors' => [],
            'images' => [],
            'created_by' => fake()->randomNumber(),
            'updated_by' => fake()->randomNumber(),
            'deleted_by' => fake()->randomNumber(),
        ];
    }
}
