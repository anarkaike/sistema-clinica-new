<?php

namespace Database\Factories;

use App\Models\AuthorizationFailure;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class AuthorizationFailureFactory extends Factory
{
    protected $model = AuthorizationFailure::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'ability' => $this->faker->randomElement(['view', 'create', 'update', 'delete', 'viewAny']),
            'model_class' => 'App\Models\Appointment',
            'model_id' => $this->faker->numberBetween(1, 1000),
            'reason' => $this->faker->sentence(),
            'ip_address' => $this->faker->ipv4(),
            'user_agent' => $this->faker->userAgent(),
            'context' => [
                'tenant_id' => $this->faker->numberBetween(1, 100),
                'attempt_count' => $this->faker->numberBetween(1, 5),
            ],
        ];
    }
}
