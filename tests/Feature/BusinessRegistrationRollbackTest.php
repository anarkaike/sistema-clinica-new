<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class BusinessRegistrationRollbackTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_transaction_rollback_on_failure()
    {
        config()->set('database.default', 'sqlite');
        config()->set('database.connections.sqlite.database', ':memory:');
        $this->artisan('migrate');
        $payload = [
            'business' => [
                'name' => 'Clinica Rollback',
                'plan_id' => 999999,
            ],
            'unit' => [
                'email' => 'rollback@aurora.com',
            ],
            'user' => [
                'name' => 'Admin RB',
                'email' => 'admin.rollback@aurora.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $resp = $this->post('/register/business', $payload);
        $this->assertTrue(in_array($resp->status(), [302, 500]));

        $this->assertNull(User::where('email', 'admin.rollback@aurora.com')->first());
        $this->assertNull(Business::where('name', 'Clinica Rollback')->first());
    }
}
