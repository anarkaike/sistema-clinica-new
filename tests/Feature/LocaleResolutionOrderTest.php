<?php

namespace Tests\Feature;

use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class LocaleResolutionOrderTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        DB::table('businesses')->where('business_id', 10)->delete();
        DB::table('market_verticals')->where('name', 'V')->delete();
    }

    public function test_user_preferred_over_business_and_header()
    {
        $mvId = DB::table('market_verticals')->insertGetId(['name' => 'V', 'key' => 'v-'.uniqid(), 'is_active' => 1, 'created_at' => now(), 'updated_at' => now()]);
        DB::table('businesses')->insert(['market_vertical_id' => $mvId, 'name' => 'B', 'locale' => 'en', 'created_at' => now(), 'updated_at' => now()]);
        $businessId = DB::getPdo()->lastInsertId();
        
        $user = DB::table('users')->insertGetId(['name' => 'U', 'email' => 'u@example.com', 'password' => bcrypt('x'), 'is_active' => 1, 'preferred_locale' => 'pt-BR']);
        
        $resp = $this->withSession([
            'business_id' => $businessId,
            'user' => ['id' => $user, 'preferred_locale' => 'pt-BR'],
        ])->get('/debug/locale', ['Accept-Language' => 'en-US']);
        
        $resp->assertStatus(200);
        $json = $resp->json();
        $this->assertSame('pt_BR', $json['locale']);
    }
}
