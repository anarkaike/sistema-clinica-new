<?php

namespace Database\Factories;

use App\Models\NotificationSetting;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class NotificationSettingFactory extends Factory
{
    protected $model = NotificationSetting::class;

    public function definition(): array
    {
        $business = Business::factory()->create();
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();

        return [
            'business_unit_id' => $businessUnit->business_unit_id,
            'business_id' => $business->business_id,
            'user_id' => $user->id,
            'email_alerts' => fake()->boolean(),
            'msg_alerts' => fake()->boolean(),
            'appointment_reminders' => fake()->boolean(),
            'marketing_emails' => fake()->boolean(),
        ];
    }
}
