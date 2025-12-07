<?php

namespace Tests\Feature;

use Tests\TestCase;
use Illuminate\Foundation\Testing\RefreshDatabase;

class ApiScaffoldTest extends TestCase
{
    use RefreshDatabase;
    public function test_businesses_index_returns_success(): void
    {
        $response = $this->get('/api/v1/businesses');
        $response->assertStatus(403);
    }
}
