<?php

namespace Tests\Feature;

use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Foundation\Testing\WithoutMiddleware;
use Tests\TestCase;

class DocsAndPingTest extends TestCase
{
    use RefreshesPostgresDatabase;
    use WithoutMiddleware;

    public function test_ping_endpoint_returns_ok_true()
    {
        $this->get('/api/ping')->assertStatus(200)->assertJson(['ok' => true]);
    }

    public function test_docs_json_endpoint_serves_file()
    {
        $resp = $this->get('/api/v1/docs');
        $resp->assertStatus(200);
    }

    public function test_docs_ui_endpoint_serves_file()
    {
        $resp = $this->get('/api/v1/docs/ui');
        $resp->assertStatus(200);
    }

    public function test_docs_headers_endpoint_returns_expected_keys()
    {
        $resp = $this->getJson('/api/v1/docs/headers');
        $resp->assertStatus(200);
        $resp->assertJsonStructure(['X-Request-Id', 'X-Business-Id', 'Authorization']);
    }
}
