<?php

namespace Tests\Feature\Auth;

use App\Models\MarketVertical;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class SimpleBusinessTest extends TestCase
{
    use RefreshesPostgresDatabase;
    public function test_simple_business_creation(): void
    {
        // Transações já limpam automaticamente com RefreshDatabase
        // Não precisa deletar manualmente

        $marketVertical = MarketVertical::factory()->create();

        // Criar business diretamente (sem API)
        $business = \DB::table('businesses')->insert([
            'market_vertical_id' => $marketVertical->market_vertical_id,
            'name' => 'Test Business',
            'domain' => 'test.com',
            'slug' => 'test-business',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        dump('Direct insert result: ' . $business);

        // Verificar se existe
        $count = \DB::table('businesses')->where('name', 'Test Business')->count();
        dump('Business count after insert: ' . $count);

        $this->assertGreaterThan(0, $count);
    }
}
