<?php

namespace Tests\Feature;

use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class IntegrationMessagesPersistenceTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_audio_persists_integration_message_row()
    {
        if (config('database.default') === 'sqlite') {
            $this->markTestSkipped('Persistência desabilitada em sqlite');
        }
        Http::fake([
            '*' => function ($request) {
                return Http::response(['status' => 'sent', 'key' => ['id' => 'MSG123']], 200);
            },
        ]);

        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        $business = \App\Models\Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $res = $this->postJson('/api/v1/integrations/evolution/messages/audio', [
            'business_id' => $business->business_id,
            'instance' => 'my-instance',
            'number' => '5599',
            'audio' => 'https://example.com/audio.mp3',
        ]);

        $res->assertStatus(200)->assertJson(['data' => ['status' => 'sent']]);

        $exists = DB::table('integration_messages')->where([
            ['provider', '=', 'evolution'],
            ['external_id', '=', 'MSG123'],
        ])->exists();
        $this->assertTrue($exists);
    }
}
