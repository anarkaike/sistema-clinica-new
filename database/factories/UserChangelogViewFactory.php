<?php

namespace Database\Factories;

use App\Models\UserChangelogView;
use Illuminate\Database\Eloquent\Factories\Factory;

class UserChangelogViewFactory extends Factory
{
    protected $model = UserChangelogView::class;

    public function definition(): array
    {
        return [
            'user_id' => fake()->randomNumber(),
            'business_id' => fake()->randomNumber(),
            'version' => fake()->numerify('#.##'),
            'viewed_at' => fake()->dateTime(),
        ];
    }
}
