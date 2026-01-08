<?php

namespace Tests\Feature;

use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ApiScaffoldTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_businesses_index_returns_success(): void
    {
        $user = User::factory()->create();
        $token = $user->createToken('test')->plainTextToken;
        $response = $this->withHeader('Authorization', 'Bearer '.$token)
            ->getJson('/api/v1/businesses');
        $response->assertStatus(200);
    }
}
