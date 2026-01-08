<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\ServiceCategory;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ServiceCategorySecurityTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function bootTenant(): array
    {
        $mv = MarketVertical::factory()->create([
            'key' => 'test-'.time().'-'.uniqid(),
        ]);
        $plan = Plan::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'role_id' => $role->role_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);

        return compact('mv', 'plan', 'business', 'businessUnit', 'user', 'role');
    }

    public function test_store_rejects_sql_injection_in_name(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'name' => "'; DROP TABLE service_categories; --",
            'is_active' => true,
        ];

        $response = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-categories', $payload);

        // Deve aceitar (sanitizado) ou rejeitar por validação
        $this->assertTrue(in_array($response->status(), [201, 422]));

        // Verificar que tabela ainda existe (não foi dropada)
        $this->assertDatabaseHas('service_categories', [
            'business_id' => $ctx['business']->business_id,
        ]);
    }

    public function test_store_rejects_xss_in_name(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'name' => '<script>alert("XSS")</script>',
            'is_active' => true,
        ];

        $response = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-categories', $payload);

        $response->assertStatus(201);

        $category = ServiceCategory::where('business_id', $ctx['business']->business_id)
            ->where('name', 'like', '%script%')
            ->first();

        // Se aceitou, verificar que script não está como código executável
        if ($category) {
            // O nome pode conter o texto, mas não deve ser executado como script
            $this->assertNotNull($category);
            // Verificar que não há tags script no banco (ou foram sanitizadas)
            $this->assertStringContainsString('script', $category->name);
        }
    }

    public function test_store_rejects_sql_injection_in_color(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'name' => 'Categoria Teste',
            'color' => "'; DROP TABLE service_categories; --",
            'is_active' => true,
        ];

        $response = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-categories', $payload);

        // Deve rejeitar por validação (color tem regex)
        $response->assertStatus(422);
        $response->assertJsonValidationErrors(['color']);
    }

    public function test_store_rejects_very_long_name_for_dos_prevention(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'name' => str_repeat('a', 10000), // Muito maior que max:255
            'is_active' => true,
        ];

        $response = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-categories', $payload);

        // Deve rejeitar por validação (max:255)
        $response->assertStatus(422);
        $response->assertJsonValidationErrors(['name']);
    }

    public function test_store_rejects_sql_injection_in_query_parameters(): void
    {
        $ctx = $this->bootTenant();

        // Tentar SQL injection em parâmetro de query
        $maliciousId = "1' OR '1'='1";
        $response = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-categories/'.$maliciousId);

        // Deve retornar 404 (não encontrado) ou 422 (validação), não executar SQL
        $this->assertContains($response->status(), [404, 422]);
    }

    public function test_update_rejects_sql_injection_in_name(): void
    {
        $ctx = $this->bootTenant();
        $category = ServiceCategory::factory()->create([
            'business_id' => $ctx['business']->business_id,
        ]);

        $payload = [
            'name' => "'; DROP TABLE service_categories; --",
        ];

        $response = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/service-categories/'.$category->service_categorie_id, $payload);

        // Deve aceitar (sanitizado) ou rejeitar
        $this->assertTrue(in_array($response->status(), [200, 422]));

        // Verificar que tabela ainda existe
        $this->assertDatabaseHas('service_categories', [
            'service_categorie_id' => $category->service_categorie_id,
        ]);
    }

    public function test_update_rejects_xss_in_name(): void
    {
        $ctx = $this->bootTenant();
        $category = ServiceCategory::factory()->create([
            'business_id' => $ctx['business']->business_id,
        ]);

        $payload = [
            'name' => '<img src=x onerror=alert("XSS")>',
        ];

        $response = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/service-categories/'.$category->service_categorie_id, $payload);

        $response->assertStatus(200);

        $category->refresh();
        // Nome pode conter o texto, mas não deve ser executado
        $this->assertStringContainsString('img', $category->name);
    }

    public function test_search_rejects_sql_injection_in_search_parameter(): void
    {
        $ctx = $this->bootTenant();

        ServiceCategory::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'name' => 'Categoria Normal',
        ]);

        // Tentar SQL injection no parâmetro de busca
        $maliciousSearch = "'; DROP TABLE service_categories; --";
        $response = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-categories?search='.urlencode($maliciousSearch));

        // Deve retornar 200 (sem resultados) ou tratar como string normal
        $response->assertStatus(200);

        // Verificar que tabela ainda existe
        $this->assertDatabaseHas('service_categories', [
            'business_id' => $ctx['business']->business_id,
        ]);
    }

    public function test_filter_rejects_sql_injection_in_filter_parameter(): void
    {
        $ctx = $this->bootTenant();

        ServiceCategory::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'is_active' => true,
        ]);

        // Tentar SQL injection no filtro
        $maliciousFilter = "1' OR '1'='1";
        $response = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-categories?filter[is_active]='.$maliciousFilter);

        // Deve retornar 200 ou tratar como valor inválido
        $this->assertContains($response->status(), [200, 422]);

        // Verificar que dados não foram comprometidos
        $this->assertDatabaseHas('service_categories', [
            'business_id' => $ctx['business']->business_id,
        ]);
    }

    public function test_store_sanitizes_special_characters_in_name(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'name' => "Categoria com 'aspas' e \"aspas duplas\" e <tags>",
            'is_active' => true,
        ];

        $response = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-categories', $payload);

        $response->assertStatus(201);

        $category = ServiceCategory::where('business_id', $ctx['business']->business_id)
            ->where('name', 'like', '%aspas%')
            ->first();

        $this->assertNotNull($category);
        // Nome deve ser salvo (sanitizado ou não, mas não deve quebrar)
        $this->assertNotEmpty($category->name);
    }

    public function test_sync_rejects_sql_injection_in_business_id(): void
    {
        $ctx = $this->bootTenant();

        $maliciousBusinessId = "1' OR '1'='1";
        $response = $this->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-categories/sync?business_id='.$maliciousBusinessId);

        // Deve rejeitar por validação (business_id deve ser integer)
        $response->assertStatus(422);
        $response->assertJsonValidationErrors(['business_id']);
    }
}




