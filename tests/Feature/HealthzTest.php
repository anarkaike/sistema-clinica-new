<?php

namespace Tests\Feature;

use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class HealthzTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_healthz_endpoint_returns_ok_true()
    {
        $this->get('/healthz')->assertStatus(200)->assertJson(['ok' => true]);
    }
}
