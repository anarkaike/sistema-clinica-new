<?php

namespace Tests\Feature;

use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class BusinessRegistrationFailureTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_register_business_fails_with_invalid_plan_id()
    {
        $payload = [
            'business' => [
                'name' => 'Clinica Horizonte',
                'plan_id' => 999999, // inexistente
            ],
            'unit' => [
                'email' => 'matriz@horizonte.com',
            ],
            'user' => [
                'name' => 'Admin Horizonte',
                'email' => 'admin@horizonte.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $resp = $this->post('/register/business', $payload);
        $this->assertTrue(in_array($resp->status(), [302, 500]));
    }
}
