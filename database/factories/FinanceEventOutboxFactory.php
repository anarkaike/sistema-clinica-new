<?php

namespace Database\Factories;

use App\Models\FinanceEventOutbox;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class FinanceEventOutboxFactory extends Factory
{
    protected $model = FinanceEventOutbox::class;

    public function definition(): array
    {
        return [
            'event_type' => 'App\\Domain\\Finance\\Events\\SaleRegistered',
            'payload' => [
                'sale_id' => $this->faker->randomNumber(),
                'aggregate' => ['total' => $this->faker->randomFloat(2, 10, 500)],
            ],
            'status' => 'pending',
            'correlation_id' => (string) Str::uuid(),
            'available_at' => now(),
            'processed_at' => null,
            'last_error' => null,
        ];
    }

    public function pastAvailable(): self
    {
        return $this->state(fn () => [
            'available_at' => now()->subMinute(),
        ]);
    }
}
