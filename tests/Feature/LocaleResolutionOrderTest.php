<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class LocaleResolutionOrderTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_preferred_over_business_and_header()
    {
        DB::table('market_verticals')->insert(['market_vertical_id' => 1, 'name' => 'V', 'key' => 'v', 'is_active' => 1, 'created_at' => now(), 'updated_at' => now()]);
        DB::table('businesses')->insert(['business_id' => 10, 'market_vertical_id' => 1, 'name' => 'B', 'locale' => 'en', 'created_at' => now(), 'updated_at' => now()]);
        
        $user = DB::table('users')->insertGetId(['name' => 'U', 'email' => 'u@example.com', 'password' => bcrypt('x'), 'is_active' => 1, 'preferred_locale' => 'pt-BR']);
        
        $resp = $this->withSession([
            'business_id' => 10,
            'user' => ['id' => $user, 'preferred_locale' => 'pt-BR'],
        ])->get('/debug/locale', ['Accept-Language' => 'en-US']);
        
        $resp->assertStatus(200);
        $json = $resp->json();
        $this->assertSame('pt_BR', $json['locale']);
    }
}
