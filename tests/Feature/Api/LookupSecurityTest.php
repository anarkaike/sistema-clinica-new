<?php

namespace Tests\Feature\Api;

use App\Models\Lookup;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class LookupSecurityTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function bootTenant(): array
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = \App\Models\Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => null]);
        $token = $user->createToken('test')->plainTextToken;

        return compact('mv', 'plan', 'business', 'user', 'role', 'token');
    }

    public function test_sql_injection_in_type_field(): void
    {
        $ctx = $this->bootTenant();
        // Cria um lookup para verificar que a tabela funciona
        $testLookup = Lookup::factory()->create();

        $maliciousType = "'; DROP TABLE lookups; --";

        $payload = [
            'type' => $maliciousType,
            'value' => 'test_value_'.uniqid(),
            'label' => 'Test Label',
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        // Deve aceitar o valor (sanitizado) ou rejeitar com validação
        // O importante é que não deve executar SQL malicioso
        $this->assertContains($res->status(), [201, 422], 'Deve criar ou rejeitar, mas não executar SQL');

        // Verifica que a tabela ainda existe e o lookup de teste ainda está lá
        $this->assertDatabaseHas('lookups', ['lookup_id' => $testLookup->lookup_id]);
    }

    public function test_sql_injection_in_value_field(): void
    {
        $ctx = $this->bootTenant();
        // Cria um lookup para verificar que a tabela funciona
        $testLookup = Lookup::factory()->create();

        $maliciousValue = "1' OR '1'='1";

        $payload = [
            'type' => 'test_type_'.uniqid(),
            'value' => $maliciousValue,
            'label' => 'Test Label',
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $this->assertContains($res->status(), [201, 422]);
        // Verifica que não houve SQL injection - o lookup de teste ainda existe
        $this->assertDatabaseHas('lookups', ['lookup_id' => $testLookup->lookup_id]);
    }

    public function test_sql_injection_in_label_field(): void
    {
        $ctx = $this->bootTenant();
        // Cria um lookup para verificar que a tabela funciona
        $testLookup = Lookup::factory()->create();

        $maliciousLabel = "'; DELETE FROM lookups WHERE '1'='1";

        $payload = [
            'type' => 'test_type_'.uniqid(),
            'value' => 'test_value_'.uniqid(),
            'label' => $maliciousLabel,
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $this->assertContains($res->status(), [201, 422]);
        // Verifica que não houve SQL injection - o lookup de teste ainda existe
        $this->assertDatabaseHas('lookups', ['lookup_id' => $testLookup->lookup_id]);
    }

    public function test_xss_in_label_field(): void
    {
        $ctx = $this->bootTenant();
        $xssPayload = '<script>alert("XSS")</script>';

        $payload = [
            'type' => 'test_type_'.uniqid(),
            'value' => 'test_value_'.uniqid(),
            'label' => $xssPayload,
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        if ($res->status() === 201) {
            $data = $res->json('data');
            // O label deve ser sanitizado ou escapado
            $this->assertStringContainsString($xssPayload, $data['label'] ?? '', 'Label deve ser armazenado como enviado (sanitização no frontend)');
        } else {
            $this->assertEquals(422, $res->status(), 'Deve rejeitar XSS ou sanitizar');
        }
    }

    public function test_unauthorized_access_without_token(): void
    {
        $res = $this->getJson('/api/v1/lookups');

        $res->assertStatus(401);
    }

    public function test_unauthorized_access_with_invalid_token(): void
    {
        $res = $this
            ->withHeader('Authorization', 'Bearer invalid_token_12345')
            ->getJson('/api/v1/lookups');

        $res->assertStatus(401);
    }

    public function test_unauthorized_create_without_token(): void
    {
        $payload = [
            'type' => 'test_type',
            'value' => 'test_value',
            'label' => 'Test Label',
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(401);
    }

    public function test_unauthorized_update_without_token(): void
    {
        $lookup = Lookup::factory()->create();

        $res = $this->putJson('/api/v1/lookups/'.$lookup->lookup_id, [
            'type' => $lookup->type,
            'value' => $lookup->value,
            'label' => 'Updated',
            'display_order' => 1,
            'is_active' => true,
        ]);

        $res->assertStatus(401);
    }

    public function test_unauthorized_delete_without_token(): void
    {
        $lookup = Lookup::factory()->create();

        $res = $this->deleteJson('/api/v1/lookups/'.$lookup->lookup_id);

        $res->assertStatus(401);
    }

    public function test_path_traversal_in_id_parameter(): void
    {
        $ctx = $this->bootTenant();
        $maliciousId = '../../../etc/passwd';

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups/'.$maliciousId);

        // Deve retornar 404 ou 422, não executar path traversal
        $this->assertContains($res->status(), [404, 422, 400]);
    }

    public function test_sql_injection_in_filter_parameter(): void
    {
        $ctx = $this->bootTenant();
        // Cria um lookup para verificar que a tabela funciona
        $testLookup = Lookup::factory()->create();

        $maliciousFilter = "'; DROP TABLE lookups; --";

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]='.urlencode($maliciousFilter));

        // Deve retornar 200 (sem resultados) ou 422, não executar SQL
        $this->assertContains($res->status(), [200, 422]);
        // Verifica que a tabela ainda existe - o lookup de teste ainda está lá
        $this->assertDatabaseHas('lookups', ['lookup_id' => $testLookup->lookup_id]);
    }

    public function test_sql_injection_in_search_parameter(): void
    {
        $ctx = $this->bootTenant();
        // Cria um lookup para verificar que a tabela funciona
        $testLookup = Lookup::factory()->create();

        $maliciousSearch = "1' UNION SELECT * FROM users --";

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?search='.urlencode($maliciousSearch));

        // Deve retornar 200 (sem resultados) ou 422, não executar SQL
        $this->assertContains($res->status(), [200, 422]);
        // Verifica que não houve SQL injection - o lookup de teste ainda existe
        $this->assertDatabaseHas('lookups', ['lookup_id' => $testLookup->lookup_id]);
    }

    public function test_sql_injection_in_sort_parameter(): void
    {
        $ctx = $this->bootTenant();
        // Cria um lookup para verificar que a tabela funciona
        $testLookup = Lookup::factory()->create(['type' => 'status']);

        $maliciousSort = 'display_order; DROP TABLE lookups; --';

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?sort='.urlencode($maliciousSort));

        // Deve retornar 200 ou 422, não executar SQL
        $this->assertContains($res->status(), [200, 422]);
        // Verifica que a tabela ainda existe
        $this->assertDatabaseHas('lookups', ['lookup_id' => $testLookup->lookup_id]);
    }

    public function test_metadata_with_malicious_json(): void
    {
        $ctx = $this->bootTenant();
        $maliciousMetadata = '{"malicious": "<script>alert(1)</script>"}';

        $payload = [
            'type' => 'test_type_'.uniqid(),
            'value' => 'test_value_'.uniqid(),
            'label' => 'Test Label',
            'display_order' => 1,
            'is_active' => true,
            'metadata' => json_decode($maliciousMetadata, true),
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        // Deve aceitar (metadata é JSON válido) ou rejeitar
        $this->assertContains($res->status(), [201, 422]);
    }

    public function test_very_long_string_in_fields(): void
    {
        $ctx = $this->bootTenant();
        $veryLongString = str_repeat('a', 10000);

        $payload = [
            'type' => 'test_type_'.uniqid(),
            'value' => 'test_value_'.uniqid(),
            'label' => $veryLongString,
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        // Deve rejeitar (max:255 para label)
        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['label']);
    }

    public function test_unicode_and_special_characters(): void
    {
        $ctx = $this->bootTenant();
        $unicodeString = '测试 🚀 émojis ñoño 日本語';

        $payload = [
            'type' => 'test_type_'.uniqid(),
            'value' => 'test_value_'.uniqid(),
            'label' => $unicodeString,
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(201);
        $data = $res->json('data');
        $this->assertEquals($unicodeString, $data['label']);
    }

    public function test_null_byte_injection(): void
    {
        $ctx = $this->bootTenant();
        $nullByteString = "test\0null";

        $payload = [
            'type' => 'test_type_'.uniqid(),
            'value' => 'test_value_'.uniqid(),
            'label' => $nullByteString,
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        // Deve aceitar ou rejeitar, mas não quebrar
        $this->assertContains($res->status(), [201, 422]);
    }

    public function test_json_injection_in_metadata(): void
    {
        $ctx = $this->bootTenant();
        $jsonInjection = ['malicious' => '{"injected": true}'];

        $payload = [
            'type' => 'test_type_'.uniqid(),
            'value' => 'test_value_'.uniqid(),
            'label' => 'Test Label',
            'display_order' => 1,
            'is_active' => true,
            'metadata' => $jsonInjection,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        // Deve aceitar (metadata aceita qualquer JSON)
        $res->assertStatus(201);
        $data = $res->json('data');
        $this->assertEquals($jsonInjection, $data['metadata']);
    }
}
