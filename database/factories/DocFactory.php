<?php

namespace Database\Factories;

use App\Models\Doc;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Doc>
 */
class DocFactory extends Factory
{
    protected $model = Doc::class;

    public function definition(): array
    {
        return [
            'owner_id' => User::factory(),
            'title' => fake()->sentence(4),
            'content' => fake()->paragraph(),
            'visibility_level' => 'private',
            'is_global' => false,
        ];
    }
}
