<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class HealthzTest extends TestCase
{
    use RefreshDatabase;

    public function test_healthz_endpoint_returns_ok_true()
    {
        $this->get('/healthz')->assertStatus(200)->assertJson(['ok' => true]);
    }
}
