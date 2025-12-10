<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SetLocaleEndpointTest extends TestCase
{
    use RefreshDatabase;

    public function test_sets_session_locale()
    {
        $resp = $this->post('/locale', ['locale' => 'en-US']);
        $resp->assertStatus(200);
        $resp->assertJson(['ok' => true, 'locale' => 'en-US']);
        $resp->assertSessionHas('locale', 'en-US');
    }
}

