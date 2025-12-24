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
        return [
            'user_id' => User::factory(),
            'emergency_contact_name' => fake()->word(),
            'emergency_contact_phone' => fake()->phoneNumber(),
            'notes_private' => fake()->word(),
            'notes_public' => fake()->word(),
            'origin' => fake()->word(),
            'address_street' => fake()->word(),
            'address_number' => fake()->word(),
            'address_complement' => fake()->word(),
            'address_neighborhood' => fake()->word(),
            'address_city' => fake()->word(),
            'address_state' => fake()->word(),
            'address_zip_code' => fake()->word(),
        ];
    }
}
