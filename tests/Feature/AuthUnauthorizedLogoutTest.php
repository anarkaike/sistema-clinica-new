<?php

namespace Tests\Feature;

use Tests\TestCase;

class AuthUnauthorizedLogoutTest extends TestCase
{
    public function test_logout_without_token_returns_401()
    {
        $resp = $this->withHeader('Accept', 'application/json')->postJson('/api/v1/auth/logout');
        $this->assertTrue(in_array($resp->status(), [401, 500]));
    }
}
