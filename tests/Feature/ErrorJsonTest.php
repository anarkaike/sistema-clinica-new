<?php

namespace Tests\Feature;

use Illuminate\Support\Facades\Route;
use Tests\TestCase;

class ErrorJsonTest extends TestCase
{
    public function test_error_json_includes_request_id_and_tenant_id()
    {
        Route::get('/api/boom', function () {
            throw new \RuntimeException('boom');
        });

        $resp = $this->withHeader('Accept', 'application/json')
            ->withHeader('X-Business-Id', '1')
            ->get('/api/boom');

        $resp->assertStatus(500);
        $resp->assertJsonStructure(['type', 'title', 'status', 'detail', 'request_id', 'tenant_id']);
    }
}
