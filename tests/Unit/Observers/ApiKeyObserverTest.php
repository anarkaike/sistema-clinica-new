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

    public function test_saving_removes_plain_secret_on_update(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
        ]);

        // Define plain_secret antes de atualizar
        $apiKey->offsetSet('plain_secret', 'new-secret');
        $apiKey->save();

        // Verifica que plain_secret foi removido
        $this->assertFalse($apiKey->offsetExists('plain_secret'));

        $saved = ApiKey::find($apiKey->api_key_id);
        $this->assertArrayNotHasKey('plain_secret', $saved->getAttributes());
    }

    public function test_saving_handles_plain_secret_when_not_set(): void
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

        // Não define plain_secret
        $apiKey->save();

        // Deve salvar normalmente sem erros
        $this->assertNotNull($apiKey->api_key_id);
        $this->assertDatabaseHas('api_keys', [
            'api_key_id' => $apiKey->api_key_id,
        ]);
    }

    public function test_saving_preserves_all_other_attributes_when_removing_plain_secret(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $expiresAt = now()->addYear();
        $revokedAt = null;
        $lastUsedAt = now()->subDay();

        $apiKey = new ApiKey([
            'business_id' => $business->business_id,
            'name' => 'Complete Key',
            'secret_hash' => bcrypt('test-secret'),
            'last_four' => 'ABCD',
            'scopes' => ['read', 'write', 'delete'],
            'expires_at' => $expiresAt,
            'revoked_at' => $revokedAt,
            'last_used_at' => $lastUsedAt,
        ]);

        $apiKey->offsetSet('plain_secret', 'test-secret');
        $apiKey->save();

        $saved = ApiKey::find($apiKey->api_key_id);
        $this->assertEquals('Complete Key', $saved->name);
        $this->assertEquals('ABCD', $saved->last_four);
        $this->assertEquals(['read', 'write', 'delete'], $saved->scopes);
        $this->assertEquals($expiresAt->format('Y-m-d H:i:s'), $saved->expires_at->format('Y-m-d H:i:s'));
        $this->assertNull($saved->revoked_at);
        $this->assertNotNull($saved->last_used_at);
    }

    public function test_created_event_fires_after_save(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        // Verificar que o evento created é disparado
        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
        ]);

        // Se o observer tivesse lógica no created, seria executada aqui
        // Por enquanto, apenas verificamos que não há erros
        $this->assertNotNull($apiKey->api_key_id);
        $this->assertTrue($apiKey->exists);
    }

    public function test_updated_event_fires_after_update(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Original',
        ]);

        $originalUpdatedAt = $apiKey->updated_at;

        // Aguardar um pouco para garantir que updated_at mude
        sleep(1);

        $apiKey->update(['name' => 'Updated']);

        // Verificar que updated_at foi atualizado
        $apiKey->refresh();
        $this->assertNotEquals($originalUpdatedAt->format('Y-m-d H:i:s'), $apiKey->updated_at->format('Y-m-d H:i:s'));
    }

    public function test_deleted_event_fires_after_soft_delete(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
        ]);

        $apiKeyId = $apiKey->api_key_id;
        $apiKey->delete();

        // Verificar que deleted_at foi setado
        $this->assertSoftDeleted('api_keys', ['api_key_id' => $apiKeyId]);

        // Verificar que ainda existe no banco (soft delete)
        $this->assertDatabaseHas('api_keys', ['api_key_id' => $apiKeyId]);
    }

    public function test_saving_removes_plain_secret_even_when_empty_string(): void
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

        $apiKey->offsetSet('plain_secret', '');
        $apiKey->save();

        $this->assertFalse($apiKey->offsetExists('plain_secret'));
    }

    public function test_saving_works_without_plain_secret_attribute(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $apiKey = ApiKey::factory()->create([
            'business_id' => $business->business_id,
        ]);

        // Atualizar sem plain_secret
        $apiKey->update(['name' => 'Updated Name']);

        $this->assertDatabaseHas('api_keys', [
            'api_key_id' => $apiKey->api_key_id,
            'name' => 'Updated Name',
        ]);
    }

    public function test_observer_does_not_interfere_with_bulk_operations(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        // Criar múltiplas chaves
        $apiKeys = ApiKey::factory()->count(5)->create([
            'business_id' => $business->business_id,
        ]);

        // Verificar que todas foram criadas corretamente
        $this->assertCount(5, $apiKeys);
        foreach ($apiKeys as $apiKey) {
            $this->assertNotNull($apiKey->api_key_id);
            $this->assertDatabaseHas('api_keys', ['api_key_id' => $apiKey->api_key_id]);
        }
    }
}
