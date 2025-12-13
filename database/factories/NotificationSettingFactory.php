<?php

namespace Database\Factories;

use App\Models\NotificationSetting;
use Illuminate\Database\Eloquent\Factories\Factory;

class NotificationSettingFactory extends Factory
{
    protected $model = NotificationSetting::class;

    public function definition(): array
    {
        return [
            'business_unit_id' => fake()->randomNumber(),
            'business_id' => fake()->randomNumber(),
            'user_id' => fake()->randomNumber(),
            'email_alerts' => fake()->boolean(),
            'msg_alerts' => fake()->boolean(),
            'appointment_reminders' => fake()->boolean(),
            'marketing_emails' => fake()->boolean(),
        ];
    }
}
