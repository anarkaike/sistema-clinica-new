<?php

namespace Tests\Feature;

use Tests\TestCase;
use Illuminate\Foundation\Testing\RefreshDatabase;
use App\Models\Business;

class BusinessRegistrationValidationTest extends TestCase
{
    use RefreshDatabase;

    public function test_missing_required_fields_returns_validation_errors()
    {
        $payload = [
            'business'  => [ ],
            'unit'      => [ ],
            'user'      => [ 
                'name'                  => '', 
                'email'                 => 'invalid', 
                'password'              => 'short', 
                'password_confirmation' => 'mismatch' 
            ],
        ];

        $resp = $this->post('/register/business', $payload);
        $resp->assertStatus(302);
        $resp->assertSessionHasErrors([
            'business.name',
            'unit.email',
            'user.name',
            'user.email',
            'user.password'
        ]);
    }

    public function test_duplicate_business_name_is_rejected()
    {
        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        Business::factory()->create(['name' => 'Clinica Aurora', 'market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $payload = [
            'business'  => [ 'name'     => 'Clinica Aurora' ],
            'unit'      => [ 'email'    => 'unique@aurora.com' ],
            'user'      => [
                'name'                  => 'Admin Aurora',
                'email'                 => 'admin.unique@aurora.com',
                'password'              => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $resp = $this->post('/register/business', $payload);
        $resp->assertStatus(302);
        $resp->assertSessionHasErrors(['business.name']);
    }
}

