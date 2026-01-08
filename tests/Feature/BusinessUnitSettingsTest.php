<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\Role;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Str;
use Tests\TestCase;

class BusinessUnitSettingsTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_can_update_business_unit_hours()
    {
        // Create role
        $role = Role::create([
            'role_name' => 'Admin',
            'slug' => 'admin'
        ]);

        // Create user and business
        $user = User::factory()->create();
        $business = Business::factory()->create(['created_by' => $user->id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        
        // Assign membership
        $user->memberships()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
            'role_id' => $role->role_id,
            'status' => 'active'
        ]);

        $token = $user->createToken('test')->plainTextToken;

        // Define hours payload
        $payload = [
            'name' => $unit->name,
            'email' => Str::random(10).'@example.com',
            'timezone' => $unit->timezone,
            'currency' => 'BRL',
            'hours' => [
                [
                    'day_of_week' => 1, // Monday
                    'opening_time' => '09:00',
                    'closing_time' => '18:00',
                    'is_closed' => false
                ],
                [
                    'day_of_week' => 0, // Sunday
                    'opening_time' => null,
                    'closing_time' => null,
                    'is_closed' => true
                ]
            ]
        ];

        // Call API
        $response = $this->withHeader('Authorization', 'Bearer '.$token)
            ->withHeader('X-Business-Id', (string) $business->business_id)
            ->putJson(sprintf('/api/v1/business-units/%s', $unit->business_unit_id), $payload);

        $response->assertStatus(200);
        
        $response->assertJsonFragment([
            'day_of_week' => 1,
            'opening_time' => '09:00'
        ]);

        $response->assertJsonFragment([
            'day_of_week' => 0,
            'is_closed' => true
        ]);
        
        // Verify DB
        $this->assertDatabaseHas('business_unit_hours', [
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 1,
            'opening_time' => '09:00',
            'is_closed' => 0
        ]);
        
        $this->assertDatabaseHas('business_unit_hours', [
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 0,
            'is_closed' => 1
        ]);
    }
}
