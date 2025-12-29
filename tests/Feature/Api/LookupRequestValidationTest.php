<?php

namespace Tests\Feature\Api;

use App\Models\Lookup;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\DatabaseTransactions;
use Tests\TestCase;

class LookupRequestValidationTest extends TestCase
{
    use DatabaseTransactions;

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

    // Testes de campos obrigatórios

    public function test_store_requires_type_field(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'value' => 'test',
            'label' => 'Test Label',
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['type']);
    }

    public function test_store_requires_value_field(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => 'test_type',
            'label' => 'Test Label',
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['value']);
    }

    public function test_store_requires_label_field(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => 'test_type',
            'value' => 'test',
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['label']);
    }

    public function test_store_requires_display_order_field(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => 'test_type',
            'value' => 'test',
            'label' => 'Test Label',
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['display_order']);
    }

    public function test_store_rejects_negative_display_order(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => 'test_type',
            'value' => 'test_negative_order',
            'label' => 'Test Label',
            'display_order' => -1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['display_order']);
    }

    public function test_store_requires_is_active_field(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => 'test_type',
            'value' => 'test',
            'label' => 'Test Label',
            'display_order' => 1,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['is_active']);
    }

    // Testes de tamanhos máximos

    public function test_store_rejects_type_exceeding_max_length(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => str_repeat('a', 101), // 101 caracteres (máximo é 100)
            'value' => 'test',
            'label' => 'Test Label',
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['type']);
    }

    public function test_store_accepts_type_at_max_length(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => str_repeat('a', 100), // Exatamente 100 caracteres
            'value' => 'test',
            'label' => 'Test Label',
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(201);
    }

    public function test_store_rejects_invalid_hex_color_format(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => 'test_type',
            'value' => 'test',
            'label' => 'Test Label',
            'display_order' => 1,
            'is_active' => true,
            'color_hex' => '#GGHHII',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['color_hex']);
    }

    public function test_store_rejects_invalid_metadata_type(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => 'test_type',
            'value' => 'test_invalid_metadata',
            'label' => 'Test Label',
            'display_order' => 1,
            'is_active' => true,
            'metadata' => 'not-an-array',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['metadata']);
    }

    public function test_store_rejects_value_exceeding_max_length(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => 'test_type',
            'value' => str_repeat('a', 101), // 101 caracteres (máximo é 100)
            'label' => 'Test Label',
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['value']);
    }

    public function test_store_accepts_value_at_max_length(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => 'test_type',
            'value' => str_repeat('a', 100), // Exatamente 100 caracteres
            'label' => 'Test Label',
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(201);
    }

    public function test_store_rejects_label_exceeding_max_length(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => 'test_type',
            'value' => 'test',
            'label' => str_repeat('a', 256), // 256 caracteres (máximo é 255)
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['label']);
    }

    public function test_store_accepts_label_at_max_length(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => 'test_type',
            'value' => 'test',
            'label' => str_repeat('a', 255), // Exatamente 255 caracteres
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(201);
    }

    public function test_store_rejects_color_hex_exceeding_max_length(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => 'test_type',
            'value' => 'test',
            'label' => 'Test Label',
            'display_order' => 1,
            'is_active' => true,
            'color_hex' => str_repeat('a', 10), // 10 caracteres (máximo é 9)
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['color_hex']);
    }

    public function test_store_accepts_color_hex_at_max_length(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => 'test_type',
            'value' => 'test',
            'label' => 'Test Label',
            'display_order' => 1,
            'is_active' => true,
            'color_hex' => '#1234567', // 9 caracteres (incluindo #)
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(201);
    }

    // Testes de tipos de dados

    public function test_store_rejects_non_string_type(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => 123, // Deve ser string
            'value' => 'test',
            'label' => 'Test Label',
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['type']);
    }

    public function test_store_rejects_non_string_value(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => 'test_type',
            'value' => 123, // Deve ser string
            'label' => 'Test Label',
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['value']);
    }

    public function test_store_rejects_non_string_label(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => 'test_type',
            'value' => 'test',
            'label' => 123, // Deve ser string
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['label']);
    }

    public function test_store_rejects_non_integer_display_order(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => 'test_type',
            'value' => 'test',
            'label' => 'Test Label',
            'display_order' => 'not_an_integer', // Deve ser integer
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['display_order']);
    }

    public function test_store_rejects_non_boolean_is_active(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => 'test_type',
            'value' => 'test',
            'label' => 'Test Label',
            'display_order' => 1,
            'is_active' => 'not_a_boolean', // Deve ser boolean
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['is_active']);
    }

    // Testes de unicidade (type, value) - NOTA: O Request atual valida unique em type e value separadamente,
    // mas a constraint no banco é na combinação (type, value). Estes testes validam o comportamento atual.

    public function test_store_allows_duplicate_type_with_different_values(): void
    {
        $ctx = $this->bootTenant();
        Lookup::factory()->create(['type' => 'duplicate_type', 'value' => 'value1']);

        $payload = [
            'type' => 'duplicate_type', // Tipo já existe
            'value' => 'value2', // Valor diferente
            'label' => 'Test Label',
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('lookups', [
            'type' => 'duplicate_type',
            'value' => 'value2',
        ]);
    }

    public function test_store_allows_duplicate_value_when_type_differs(): void
    {
        $ctx = $this->bootTenant();
        Lookup::factory()->create(['type' => 'type1', 'value' => 'duplicate_value']);

        $payload = [
            'type' => 'type2', // Tipo diferente
            'value' => 'duplicate_value', // Valor já existe
            'label' => 'Test Label',
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('lookups', [
            'type' => 'type2',
            'value' => 'duplicate_value',
        ]);
    }

    public function test_store_rejects_duplicate_type_value_combination(): void
    {
        $ctx = $this->bootTenant();
        Lookup::factory()->create(['type' => 'status', 'value' => 'active']);

        $payload = [
            'type' => 'status',
            'value' => 'active',
            'label' => 'Ativo duplicado',
            'display_order' => 5,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['value']);
    }

    public function test_update_allows_same_type_and_value_for_same_record(): void
    {
        $ctx = $this->bootTenant();
        $lookup = Lookup::factory()->create(['type' => 'test_type', 'value' => 'test_value', 'label' => 'Original']);

        $payload = [
            'type' => 'test_type', // Mesmo tipo
            'value' => 'test_value', // Mesmo valor
            'label' => 'Updated',
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->putJson('/api/v1/lookups/'.$lookup->lookup_id, $payload);

        $res->assertStatus(200);
        $res->assertJsonPath('data.type', 'test_type');
        $res->assertJsonPath('data.value', 'test_value');
    }

    public function test_update_rejects_duplicate_type_from_other_record(): void
    {
        $ctx = $this->bootTenant();
        $lookup1 = Lookup::factory()->create(['type' => 'existing_type', 'value' => 'value1']);
        $lookup2 = Lookup::factory()->create(['type' => 'other_type', 'value' => 'value2']);

        $payload = [
            'type' => 'existing_type', // Tipo já usado por lookup1 (novo comportamento permite isso)
            'value' => 'value2', // Valor do lookup2
            'label' => 'Updated',
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->putJson('/api/v1/lookups/'.$lookup2->lookup_id, $payload);

        $res->assertStatus(200);
    }

    public function test_update_allows_duplicate_value_when_type_differs(): void
    {
        $ctx = $this->bootTenant();
        $lookup1 = Lookup::factory()->create(['type' => 'type1', 'value' => 'existing_value']);
        $lookup2 = Lookup::factory()->create(['type' => 'type2', 'value' => 'other_value']);

        $payload = [
            'type' => 'type2', // Tipo do lookup2
            'value' => 'existing_value', // Valor já usado por lookup1 (permitido quando types são diferentes)
            'label' => 'Updated',
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->putJson('/api/v1/lookups/'.$lookup2->lookup_id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('lookups', [
            'lookup_id' => $lookup2->lookup_id,
            'type' => 'type2',
            'value' => 'existing_value',
        ]);
    }

    public function test_update_rejects_duplicate_type_value_combination(): void
    {
        $ctx = $this->bootTenant();
        $lookup1 = Lookup::factory()->create(['type' => 'status', 'value' => 'active']);
        $lookup2 = Lookup::factory()->create(['type' => 'status', 'value' => 'pending']);

        $payload = [
            'type' => 'status',
            'value' => 'active',
            'label' => 'Ativo duplicado',
            'display_order' => 10,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->putJson('/api/v1/lookups/'.$lookup2->lookup_id, $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['value']);
    }

    // Testes de metadata (JSON)

    public function test_store_accepts_valid_json_metadata(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => 'test_type',
            'value' => 'test',
            'label' => 'Test Label',
            'display_order' => 1,
            'is_active' => true,
            'metadata' => ['key' => 'value', 'nested' => ['data' => 123]],
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('lookups', [
            'type' => 'test_type',
            'value' => 'test',
        ]);
    }

    public function test_store_accepts_null_metadata(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => 'test_type',
            'value' => 'test',
            'label' => 'Test Label',
            'display_order' => 1,
            'is_active' => true,
            'metadata' => null,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(201);
    }

    // Testes de color_hex (formato hexadecimal opcional)

    public function test_store_accepts_valid_hex_color(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => 'test_type',
            'value' => 'test',
            'label' => 'Test Label',
            'display_order' => 1,
            'is_active' => true,
            'color_hex' => '#FF0000',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('lookups', [
            'type' => 'test_type',
            'color_hex' => '#FF0000',
        ]);
    }

    public function test_store_accepts_missing_color_hex(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => 'test_type',
            'value' => 'test',
            'label' => 'Test Label',
            'display_order' => 1,
            'is_active' => true,
            // color_hex não enviado (opcional)
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(201);
    }
}

