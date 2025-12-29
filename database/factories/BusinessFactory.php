<?php

namespace Database\Factories;

use App\Models\Business;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class BusinessFactory extends Factory
{
    protected $model = Business::class;

    public function definition(): array
    {
        $verticalId = DB::table('market_verticals')->inRandomOrder()->value('market_vertical_id');

        if (! $verticalId) {
            $now = now();
            $verticalId = DB::table('market_verticals')->insertGetId([
                'name' => 'Estética e Beleza',
                'key' => 'estetica',
                'is_active' => true,
                'created_by' => null,
                'updated_by' => null,
                'deleted_by' => null,
                'created_at' => $now,
                'updated_at' => $now,
                'deleted_at' => null,
            ], 'market_vertical_id');
        }

        return [
            'market_vertical_id' => $verticalId,
            'name' => fake()->unique()->company(),
            'plan_id' => null,
            'domain' => fake()->unique()->domainWord(),
            'slug' => Str::slug(fake()->unique()->company()),
            'colors' => [],
            'images' => [],
            'created_by' => null,
            'updated_by' => null,
            'deleted_by' => null,
        ];
    }
}
