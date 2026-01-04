<?php

namespace Database\Factories;

use App\Models\ApiKey;
use App\Models\Business;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Str;

class ApiKeyFactory extends Factory
{
    protected $model = ApiKey::class;

    public function definition(): array
    {
        $secret = Str::random(40);
        $lastFour = mb_substr($secret, -4);

        return [
            'business_id' => null,
            'name' => fake()->words(3, true),
            'secret_hash' => Crypt::encryptString($secret),
            'last_four' => strtoupper($lastFour),
            'scopes' => ['appointments:read', 'appointments:write'],
            'last_used_at' => fake()->optional()->dateTimeBetween('-30 days', 'now'),
            'expires_at' => fake()->optional(0.3)->dateTimeBetween('now', '+1 year'),
            'revoked_at' => null,
            'created_by' => null,
            'updated_by' => null,
        ];
    }

    public function configure(): static
    {
        return $this->afterMaking(function (ApiKey $apiKey) {
            if (! $apiKey->business_id) {
                $apiKey->business_id = Business::factory()->create()->business_id;
            }
        });
    }

    public function revoked(): static
    {
        return $this->state(fn (array $attributes) => [
            'revoked_at' => fake()->dateTimeBetween('-7 days', 'now'),
        ]);
    }

    public function expired(): static
    {
        return $this->state(fn (array $attributes) => [
            'expires_at' => fake()->dateTimeBetween('-30 days', '-1 day'),
        ]);
    }
}
