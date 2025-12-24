<?php

namespace Tests\Unit\Observers;

use App\Models\ApiKey;
use App\Models\Business;
use App\Models\MarketVertical;
use App\Models\Plan;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ApiKeyObserverTest extends TestCase
{
    use RefreshDatabase;

    public function test_saving_removes_plain_secret_before_saving(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $apiKey = new ApiKey([
            'business_id' => $business->business_id,
            'name' => 'Test Key',
            'secret_hash' => bcrypt('test-secret'),
            'last_four' => '1234',
        ]);

        // Define plain_secret antes de salvar
        $apiKey->offsetSet('plain_secret', 'test-secret');

        // Salva o modelo (observer será executado)
        $apiKey->save();

        // Verifica que plain_secret foi removido
        $this->assertFalse($apiKey->offsetExists('plain_secret'));
        
        // Verifica que não foi salvo no banco
        $saved = ApiKey::find($apiKey->api_key_id);
        $this->assertNotNull($saved);
        // plain_secret não deve estar nos atributos
        $this->assertArrayNotHasKey('plain_secret', $saved->getAttributes());
    }

    public function test_saving_does_not_affect_other_attributes(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $apiKey = new ApiKey([
            'business_id' => $business->business_id,
            'name' => 'Test Key',
            'secret_hash' => bcrypt('test-secret'),
            'last_four' => '1234',
            'scopes' => ['read', 'write'],
        ]);

        $apiKey->offsetSet('plain_secret', 'test-secret');
        $apiKey->save();

        $saved = ApiKey::find($apiKey->api_key_id);
        $this->assertNotNull($saved);
        $this->assertEquals('Test Key', $saved->name);
        $this->assertEquals(['read', 'write'], $saved->scopes);
        $this->assertEquals('1234', $saved->last_four);
    }

    public function test_created_executes_after_creation(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        
        // Observer tem método created() vazio, mas podemos verificar que não causa erro
        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
        ]);

        $this->assertNotNull($apiKey);
        $this->assertDatabaseHas('api_keys', [
            'api_key_id' => $apiKey->api_key_id,
        ]);
    }

    public function test_updated_executes_after_update(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Nome Original',
        ]);

        // Observer tem método updated() vazio, mas podemos verificar que não causa erro
        $apiKey->update(['name' => 'Nome Atualizado']);

        $this->assertDatabaseHas('api_keys', [
            'api_key_id' => $apiKey->api_key_id,
            'name' => 'Nome Atualizado',
        ]);
    }

    public function test_deleted_executes_after_deletion(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
        ]);

        // Observer tem método deleted() vazio, mas podemos verificar que não causa erro
        $apiKey->delete();

        $this->assertSoftDeleted('api_keys', [
            'api_key_id' => $apiKey->api_key_id,
        ]);
    }
}

