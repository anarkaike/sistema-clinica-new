<?php

namespace Tests\Feature;

use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\App;
use Tests\TestCase;

class LocaleMiddlewareTest extends TestCase
{
    use RefreshesPostgresDatabase;
    public function test_sets_locale_from_accept_language_pt_br()
    {
        $response = $this->get('/login', ['Accept-Language' => 'pt-BR,pt;q=0.9']);
        $response->assertStatus(200);
        $this->assertSame('pt_BR', App::getLocale());
    }

    public function test_fallbacks_to_config_locale_when_header_missing()
    {
        $response = $this->get('/login');
        $response->assertStatus(200);
        $this->assertSame(config('app.locale'), App::getLocale());
    }
}
