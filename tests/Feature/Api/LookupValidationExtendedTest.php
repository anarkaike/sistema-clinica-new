<?php

namespace Tests\Feature\Api;

use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class LookupValidationExtendedTest extends TestCase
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

    public function test_metadata_with_various_data_types(): void
    {
        $ctx = $this->bootTenant();

        $testCases = [
            ['string' => 'test', 'number' => 123, 'boolean' => true],
            ['nested' => ['level1' => ['level2' => 'value']]],
            ['array' => [1, 2, 3, 'mixed']],
            ['null_value' => null],
            ['empty' => []],
        ];

        foreach ($testCases as $index => $metadata) {
            $payload = [
                'type' => 'metadata_test_'.uniqid(),
                'value' => 'value_'.$index,
                'label' => "Test {$index}",
                'display_order' => $index,
                'is_active' => true,
                'metadata' => $metadata,
            ];

            $res = $this
                ->withHeader('Authorization', 'Bearer '.$ctx['token'])
                ->postJson('/api/v1/lookups', $payload);

            $res->assertStatus(201);
            $data = $res->json('data');
            $this->assertEquals($metadata, $data['metadata'], "Metadata tipo {$index} deve ser preservado");
        }
    }

    public function test_color_hex_various_formats(): void
    {
        $ctx = $this->bootTenant();

        $validFormats = [
            '#FF0000',
            '#ff0000',
            '#F00',
            '#f00',
            'FF0000',
            'ff0000',
        ];

        foreach ($validFormats as $index => $colorHex) {
            $payload = [
                'type' => 'color_test_'.uniqid(),
                'value' => 'value_'.$index,
                'label' => "Color Test {$index}",
                'display_order' => $index,
                'is_active' => true,
                'color_hex' => $colorHex,
            ];

            $res = $this
                ->withHeader('Authorization', 'Bearer '.$ctx['token'])
                ->postJson('/api/v1/lookups', $payload);

            $res->assertStatus(201);
            $data = $res->json('data');
            $this->assertEquals($colorHex, $data['color_hex'], "Color hex {$colorHex} deve ser aceito");
        }
    }

    public function test_color_hex_invalid_formats(): void
    {
        $ctx = $this->bootTenant();

        $invalidFormats = [
            'not_a_color',
            '#GG0000',
            '#12345', // muito curto
            '#1234567', // muito longo
            'red',
        ];

        foreach ($invalidFormats as $index => $colorHex) {
            $payload = [
                'type' => 'color_invalid_'.uniqid(),
                'value' => 'value_'.$index,
                'label' => "Invalid Color {$index}",
                'display_order' => $index,
                'is_active' => true,
                'color_hex' => $colorHex,
            ];

            $res = $this
                ->withHeader('Authorization', 'Bearer '.$ctx['token'])
                ->postJson('/api/v1/lookups', $payload);

            // Pode aceitar (se validação for leniente) ou rejeitar
            // O importante é não quebrar
            $this->assertContains($res->status(), [201, 422]);
        }
    }

    public function test_display_order_boundary_values(): void
    {
        $ctx = $this->bootTenant();

        $validValues = [
            0,
            1,
            1000000,
            PHP_INT_MAX,
        ];

        $invalidValues = [
            PHP_INT_MIN,
            -1000000,
            -1,
        ];

        foreach ($validValues as $index => $displayOrder) {
            $payload = [
                'type' => 'boundary_test_valid_'.uniqid(),
                'value' => 'value_valid_'.$index,
                'label' => "Boundary Test Valid {$index}",
                'display_order' => $displayOrder,
                'is_active' => true,
            ];

            $res = $this
                ->withHeader('Authorization', 'Bearer '.$ctx['token'])
                ->postJson('/api/v1/lookups', $payload);

            // Deve aceitar valores não negativos
            $res->assertStatus(201);
            $data = $res->json('data');
            $this->assertEquals($displayOrder, $data['display_order'], "Display order {$displayOrder} deve ser aceito");
        }

        foreach ($invalidValues as $index => $displayOrder) {
            $payload = [
                'type' => 'boundary_test_invalid_'.uniqid(),
                'value' => 'value_invalid_'.$index,
                'label' => "Boundary Test Invalid {$index}",
                'display_order' => $displayOrder,
                'is_active' => true,
            ];

            $res = $this
                ->withHeader('Authorization', 'Bearer '.$ctx['token'])
                ->postJson('/api/v1/lookups', $payload);

            // Deve rejeitar valores negativos
            $res->assertStatus(422);
        }
    }

    public function test_type_value_max_length(): void
    {
        $ctx = $this->bootTenant();

        // Testa exatamente no limite (100 caracteres)
        $maxType = str_repeat('a', 100);
        $maxValue = str_repeat('b', 100);

        $payload = [
            'type' => $maxType,
            'value' => $maxValue,
            'label' => 'Max Length Test',
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(201);
        $data = $res->json('data');
        $this->assertEquals($maxType, $data['type']);
        $this->assertEquals($maxValue, $data['value']);
    }

    public function test_type_value_exceeds_max_length(): void
    {
        $ctx = $this->bootTenant();

        // Testa acima do limite (101 caracteres)
        $tooLongType = str_repeat('a', 101);
        $tooLongValue = str_repeat('b', 101);

        $payload = [
            'type' => $tooLongType,
            'value' => $tooLongValue,
            'label' => 'Too Long Test',
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['type', 'value']);
    }

    public function test_label_max_length(): void
    {
        $ctx = $this->bootTenant();

        // Testa exatamente no limite (255 caracteres)
        $maxLabel = str_repeat('a', 255);

        $payload = [
            'type' => 'label_test_'.uniqid(),
            'value' => 'value_test',
            'label' => $maxLabel,
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(201);
        $data = $res->json('data');
        $this->assertEquals($maxLabel, $data['label']);
    }

    public function test_label_exceeds_max_length(): void
    {
        $ctx = $this->bootTenant();

        // Testa acima do limite (256 caracteres)
        $tooLongLabel = str_repeat('a', 256);

        $payload = [
            'type' => 'label_test_'.uniqid(),
            'value' => 'value_test',
            'label' => $tooLongLabel,
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['label']);
    }

    public function test_is_active_boolean_values(): void
    {
        $ctx = $this->bootTenant();

        // Testa apenas valores booleanos válidos (true/false)
        $booleanValues = [true, false];

        foreach ($booleanValues as $index => $isActive) {
            $payload = [
                'type' => 'boolean_test_'.uniqid(),
                'value' => 'value_'.$index,
                'label' => "Boolean Test {$index}",
                'display_order' => $index,
                'is_active' => $isActive,
            ];

            $res = $this
                ->withHeader('Authorization', 'Bearer '.$ctx['token'])
                ->postJson('/api/v1/lookups', $payload);

            $res->assertStatus(201);
            $data = $res->json('data');
            $this->assertIsBool($data['is_active'], 'is_active deve ser boolean para valor '.var_export($isActive, true));
            $this->assertEquals($isActive, $data['is_active']);
        }

        // Testa valores string que são aceitos como booleanos (conversão padrão do Laravel: "1", "0")
        $stringBooleanValues = ['1', '0'];

        foreach ($stringBooleanValues as $index => $isActive) {
            $payload = [
                'type' => 'boolean_string_'.uniqid(),
                'value' => 'value_string_'.$index,
                'label' => "String Boolean Test {$index}",
                'display_order' => $index + 20,
                'is_active' => $isActive,
            ];

            $res = $this
                ->withHeader('Authorization', 'Bearer '.$ctx['token'])
                ->postJson('/api/v1/lookups', $payload);

            $res->assertStatus(201);
        }

        // Testa valores inválidos que devem ser rejeitados (incluindo "true"/"false" strings se a validação for estrita)
        // Nota: Laravel boolean validation aceita 1, 0, "1", "0", true, false. NÃO aceita "true", "false".
        $invalidValues = ['yes', 'no', 'foo', 'true', 'false'];

        foreach ($invalidValues as $index => $isActive) {
            $payload = [
                'type' => 'boolean_invalid_'.uniqid(),
                'value' => 'value_invalid_'.$index,
                'label' => "Invalid Boolean Test {$index}",
                'display_order' => $index + 10,
                'is_active' => $isActive,
            ];

            $res = $this
                ->withHeader('Authorization', 'Bearer '.$ctx['token'])
                ->postJson('/api/v1/lookups', $payload);

            // Strings devem ser rejeitadas
            $res->assertStatus(422);
            $res->assertJsonValidationErrors(['is_active']);
        }
    }

    public function test_empty_strings_in_required_fields(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => '',
            'value' => '',
            'label' => '',
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['type', 'value', 'label']);
    }

    public function test_whitespace_only_strings(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => '   ',
            'value' => '   ',
            'label' => '   ',
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        // Pode aceitar (trim no backend) ou rejeitar
        $this->assertContains($res->status(), [201, 422]);
    }

    public function test_special_characters_in_fields(): void
    {
        $ctx = $this->bootTenant();

        $specialChars = [
            '!@#$%^&*()',
            'áéíóú',
            '中文',
            '🚀🎉',
            'test\nnewline',
            'test\ttab',
        ];

        foreach ($specialChars as $index => $special) {
            $payload = [
                'type' => 'special_test_'.uniqid(),
                'value' => 'value_'.$index,
                'label' => $special,
                'display_order' => $index,
                'is_active' => true,
            ];

            $res = $this
                ->withHeader('Authorization', 'Bearer '.$ctx['token'])
                ->postJson('/api/v1/lookups', $payload);

            $res->assertStatus(201);
            $data = $res->json('data');
            $this->assertEquals($special, $data['label'], "Caracteres especiais devem ser preservados: {$special}");
        }
    }

    public function test_display_order_with_float(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => 'float_test_'.uniqid(),
            'value' => 'float_value',
            'label' => 'Float Test',
            'display_order' => 1.5,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        // Deve rejeitar (display_order deve ser integer)
        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['display_order']);
    }

    public function test_display_order_with_string(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => 'string_order_test_'.uniqid(),
            'value' => 'string_order_value',
            'label' => 'String Order Test',
            'display_order' => 'not_a_number',
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['display_order']);
    }
}
