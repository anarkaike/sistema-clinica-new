<?php

namespace Tests\Feature;

use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class AuthControllerTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_token_emission_and_logout_revokes_token()
    {
        config()->set('database.default', 'sqlite');
        config()->set('database.connections.sqlite.database', ':memory:');
        $this->artisan('migrate');

        $user = User::factory()->create(['email' => 'john@example.com', 'password' => bcrypt('secret123')]);

        $resp = $this->postJson('/api/v1/auth/token', ['email' => 'john@example.com', 'password' => 'secret123']);
        $resp->assertStatus(200);
        $token = $resp->json('token');
        $this->assertIsString($token);
        $this->assertNotEmpty($token);

        $logout = $this->withHeader('Authorization', 'Bearer '.$token)->postJson('/api/v1/auth/logout');
        $logout->assertStatus(200);

        $user->refresh();
        $this->assertSame(0, $user->tokens()->count());
    }

    public function test_invalid_credentials_return_401()
    {
        config()->set('database.default', 'sqlite');
        config()->set('database.connections.sqlite.database', ':memory:');
        $this->artisan('migrate');

        User::factory()->create(['email' => 'jane@example.com', 'password' => bcrypt('correctpass')]);

        $resp = $this->postJson('/api/v1/auth/token', ['email' => 'jane@example.com', 'password' => 'wrongpass']);
        $resp->assertStatus(401);
    }
}
