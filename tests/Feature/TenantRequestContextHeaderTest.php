<?php

namespace Tests\Feature;

use Tests\TestCase;

class TenantRequestContextHeaderTest extends TestCase
{
    public function test_x_request_id_header_is_added_to_response()
    {
        $uuid = '11111111-2222-3333-4444-555555555555';
        $resp = $this->withHeader('X-Request-Id', $uuid)->get('/api/ping');
        $resp->assertStatus(200);
        $this->assertSame($uuid, $resp->headers->get('X-Request-Id'));
    }
}

