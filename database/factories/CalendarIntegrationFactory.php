<?php

namespace Database\Factories;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\CalendarIntegration;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class CalendarIntegrationFactory extends Factory
{
    protected $model = CalendarIntegration::class;

    public function definition(): array
    {
        return [
            'business_id' => null,
            'business_unit_id' => null,
            'user_id' => null,
            'integration_type' => fake()->word(),
            'provider' => fake()->word(),
            'access_token' => fake()->word(),
            'refresh_token' => fake()->word(),
            'token_expiry' => now(),
            'calendar_id' => fake()->word(),
            'last_sync_status' => fake()->word(),
            'last_sync_error' => fake()->word(),
            'is_active' => fake()->boolean(),
            'created_by' => null,
            'updated_by' => null,
            'deleted_by' => null,
        ];
    }

    public function configure(): static
    {
        return $this->afterMaking(function (CalendarIntegration $integration) {
            if (! $integration->business_id) {
                $business = Business::factory()->create();
                $integration->business_id = $business->business_id;
            }

            if (! $integration->business_unit_id) {
                $businessUnit = BusinessUnit::factory()->create([
                    'business_id' => $integration->business_id,
                ]);
                $integration->business_unit_id = $businessUnit->business_unit_id;
            }

            if (! $integration->user_id) {
                $user = User::factory()->create();
                $integration->user_id = $user->id;
            }
        });
    }
}
