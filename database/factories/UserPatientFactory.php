<?php

namespace Database\Factories;

use App\Models\User;
use App\Models\UserPatient;
use Illuminate\Database\Eloquent\Factories\Factory;

class UserPatientFactory extends Factory
{
    protected $model = UserPatient::class;

    public function definition(): array
    {
        $digitsOnly = static fn (string $value, int $limit) => mb_substr(preg_replace('/\D/', '', $value), 0, $limit);
        $limited = static fn (string $value, int $limit) => mb_substr($value, 0, $limit);

        return [
            'user_id' => User::factory(),
            'emergency_contact_name' => $limited(fake()->name(), 255),
            'emergency_contact_phone' => $digitsOnly(fake()->phoneNumber(), 20),
            'notes_private' => fake()->sentence(),
            'notes_public' => fake()->sentence(),
            'origin' => $limited(fake()->word(), 255),
            'address_street' => $limited(fake()->streetName(), 255),
            'address_number' => $limited(fake()->buildingNumber(), 20),
            'address_complement' => $limited(fake()->secondaryAddress(), 255),
            'address_neighborhood' => $limited(fake()->streetName(), 255),
            'address_city' => $limited(fake()->city(), 255),
            'address_state' => strtoupper(fake()->lexify('??')),
            'address_zip_code' => $digitsOnly(fake()->postcode(), 10),
        ];
    }
}
