<?php

namespace Tests\Feature;

use App\Models\Membership;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ApiScaffoldTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_businesses_index_returns_success(): void
    {
        $user = User::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'status' => 'active']);
        $token = $user->createToken('test')->plainTextToken;
        $response = $this->withHeader('Authorization', 'Bearer '.$token)
            ->getJson('/api/v1/businesses');
        $response->assertStatus(200);
    }

    public function test_businesses_index_denies_a_user_without_membership(): void
    {
        $user = User::factory()->create();
        $this->actingAs($user, 'sanctum')->getJson('/api/v1/businesses')->assertForbidden();
    }
}
