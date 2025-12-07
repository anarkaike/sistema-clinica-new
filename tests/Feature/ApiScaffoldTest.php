<?php

namespace Tests\Feature;

use Tests\TestCase;
use Illuminate\Foundation\Testing\RefreshDatabase;
use App\Models\User;

class ApiScaffoldTest extends TestCase
{
    use RefreshDatabase;
    public function test_businesses_index_returns_success(): void
    {
        $user = User::factory()->create();
        $token = $user->createToken('test')->plainTextToken;
        $response = $this->get('/api/v1/businesses', [
            'Authorization' => 'Bearer '.$token,
        ]);
        $response->assertStatus(200);
    }
}
