<?php

namespace Database\Factories;

use App\Models\Lookup;
use Illuminate\Database\Eloquent\Factories\Factory;

class LookupFactory extends Factory
{
    private static $lookupNameSequence = 0;

    protected $model = Lookup::class;

    public function definition(): array
    {
        $uniqueId = uniqid('', true);
        return [
            'type' => 'type_'.$uniqueId,
            'value' => 'value_'.$uniqueId,
            'label' => fake()->word(),
            'display_order' => fake()->randomNumber(),
            'is_active' => fake()->boolean(),
            'metadata' => [],
            'color_hex' => fake()->hexColor(),
        ];
    }
}
