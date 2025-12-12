<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\Membership;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BusinessRegistrationTest extends TestCase
{
    use RefreshDatabase;

    public function test_register_business_creates_all_entities_and_logs_in(): void
    {
        $payload = [
            'business' => [
                'name' => 'Clinica Aurora',
            ],
            'unit' => [
                'email' => 'matriz@aurora.com',
            ],
            'user' => [
                'name' => 'Admin Aurora',
                'email' => 'admin@aurora.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $response = $this->post('/register/business', $payload);
        $response->assertRedirect('/dashboard');

        $this->assertDatabaseHas('users', ['email' => 'admin@aurora.com']);
        $this->assertDatabaseHas('businesses', ['name' => 'Clinica Aurora']);
        $this->assertDatabaseHas('business_units', ['email' => 'matriz@aurora.com']);
        $this->assertDatabaseHas('roles', ['slug' => 'admin']);

        $user = User::where('email', 'admin@aurora.com')->first();
        $business = Business::where('name', 'Clinica Aurora')->first();
        $unit = BusinessUnit::where('email', 'matriz@aurora.com')->first();
        $role = Role::where('slug', 'admin')->first();

        $this->assertNotNull($user);
        $this->assertNotNull($business);
        $this->assertNotNull($unit);
        $this->assertNotNull($role);

        $this->assertDatabaseHas('memberships', [
            'user_id' => $user->getKey(),
            'business_id' => $business->getKey(),
            'business_unit_id' => $unit->getKey(),
            'role_id' => $role->getKey(),
            'status' => 'active',
        ]);
    }
}

