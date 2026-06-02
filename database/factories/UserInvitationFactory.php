<?php

namespace Database\Factories;

use App\Models\UserInvitation;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class UserInvitationFactory extends Factory
{
    protected $model = UserInvitation::class;

    public function definition(): array
    {
        return [
            'business_id' => null,
            'business_unit_id' => null,
            'role_id' => null,
            'email' => $this->faker->unique()->safeEmail(),
            'token' => hash('sha256', Str::random(48)),
            'status' => 'pending',
            'expires_at' => now()->addHours(72),
            'accepted_at' => null,
            'invited_by' => null,
        ];
    }

    public function expired(): self
    {
        return $this->state(fn () => ['expires_at' => now()->subHour()]);
    }

    public function accepted(): self
    {
        return $this->state(fn () => ['status' => 'accepted', 'accepted_at' => now()]);
    }
}
