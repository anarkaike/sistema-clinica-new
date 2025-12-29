<?php

namespace Database\Factories;

use App\Models\Appointment;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\Service;
use App\Models\User;
use App\Models\UserPatient;
use Illuminate\Database\Eloquent\Factories\Factory;

class AppointmentFactory extends Factory
{
    protected $model = Appointment::class;

    public function definition(): array
    {
        return [
            'user_patient_id' => null,
            'business_id' => null,
            'business_unit_id' => null,
            'user_id' => null,
            'service_id' => null,
            'sale_item_id' => null,
            'start_time' => now(),
            'end_time' => now()->addHour(),
            'service_start_time' => now(),
            'service_end_time' => now()->addHour(),
            'source' => fake()->word(),
            'notes_private' => fake()->sentence(),
            'notes_public' => fake()->sentence(),
            'created_by' => null,
            'updated_by' => null,
            'deleted_by' => null,
        ];
    }

    public function configure(): static
    {
        $callback = function (Appointment $appointment) {
            $business = null;

            if ($appointment->business_id) {
                $business = Business::find($appointment->business_id);
            }

            if (! $business) {
                $business = Business::factory()->create();
                $appointment->business_id = $business->business_id;
            }

            $appointment->business_unit_id ??= BusinessUnit::factory()->create([
                'business_id' => $appointment->business_id,
            ])->business_unit_id;

            $appointment->service_id ??= Service::factory()->create([
                'business_id' => $appointment->business_id,
                'business_unit_id' => $appointment->business_unit_id,
            ])->service_id;

            $appointment->user_id ??= User::factory()->create()->id;
            $appointment->user_patient_id ??= UserPatient::factory()->create()->user_patient_id;
        };

        return $this->afterMaking($callback)->afterCreating(function (Appointment $appointment) use ($callback) {
            $callback($appointment);
            $appointment->save();
        });
    }
}

