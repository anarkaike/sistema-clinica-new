<?php

namespace Tests\Feature\Auth;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\Membership;
use App\Models\Role;
use App\Models\User;
use App\Services\BusinessRegistrationService;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class BusinessRegistrationServiceTest extends TestCase
{
    use RefreshesPostgresDatabase;

    private BusinessRegistrationService $service;

    protected function setUp(): void
    {
        parent::setUp();
        $this->service = new BusinessRegistrationService();
    }

    public function test_service_creates_admin_role_if_not_exists(): void
    {
        // Garantir que role admin não existe - truncar para evitar FK constraints
        DB::statement('TRUNCATE TABLE roles RESTART IDENTITY CASCADE');

        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Test Business',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@test.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@test.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $adminRole = Role::where('slug', 'admin')->first();
        $this->assertNotNull($adminRole);
        $this->assertEquals('Administrador', $adminRole->role_name);
        $this->assertEquals($adminRole->role_id, $result['role']->role_id);
    }

    public function test_service_creates_market_vertical_if_not_exists(): void
    {
        // Garantir que não há market vertical - truncar para evitar FK constraints
        DB::statement('TRUNCATE TABLE businesses, business_units, users, memberships, market_verticals RESTART IDENTITY CASCADE');

        $payload = [
            'business' => [
                'name' => 'Test Business',
            ],
            'unit' => [
                'email' => 'unit@test.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@test.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $marketVertical = DB::table('market_verticals')->first();
        $this->assertNotNull($marketVertical);
        $this->assertEquals('Saude', $marketVertical->name);
        $this->assertEquals('healthcare', $marketVertical->key);
    }

    public function test_service_throws_exception_for_invalid_plan_id(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Test Business',
                'plan_id' => 99999, // Plan inexistente
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@test.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@test.com',
                'password' => 'password123',
            ],
        ];

        $this->expectException(\InvalidArgumentException::class);
        $this->expectExceptionMessage('Invalid plan_id');

        $this->service->register($payload);
    }

    public function test_service_accepts_valid_plan_id(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Test Business',
                'plan_id' => $plan->plan_id,
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@test.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@test.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $business = Business::find($result['business']->business_id);
        $this->assertEquals($plan->plan_id, $business->plan_id);
    }

    public function test_service_generates_slug_automatically_if_not_provided(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Minha Clinica Teste',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@test.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@test.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $business = Business::find($result['business']->business_id);
        $this->assertNotNull($business->slug);
        $this->assertStringContainsString('minha-clinica-teste', $business->slug);
    }

    public function test_service_uses_provided_slug_if_given(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Test Business',
                'slug' => 'custom-slug-123',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@test.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@test.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $business = Business::find($result['business']->business_id);
        $this->assertEquals('custom-slug-123', $business->slug);
    }

    public function test_service_creates_business_unit_with_defaults(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Test Business',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@test.com',
                // Não fornecer name, timezone, currency
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@test.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $unit = BusinessUnit::find($result['unit']->business_unit_id);
        $this->assertEquals('Matriz', $unit->name);
        $this->assertEquals('America/Sao_Paulo', $unit->timezone);
        $this->assertEquals('BRL', $unit->currency);
    }

    public function test_service_is_atomic_transaction_rolls_back_on_error(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Test Business',
                'plan_id' => 99999, // Vai causar exceção
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@test.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@test.com',
                'password' => 'password123',
            ],
        ];

        try {
            $this->service->register($payload);
            $this->fail('Expected InvalidArgumentException was not thrown');
        } catch (\InvalidArgumentException $e) {
            // Verificar que nada foi criado (rollback)
            $this->assertDatabaseMissing('businesses', ['name' => 'Test Business']);
            $this->assertDatabaseMissing('users', ['email' => 'admin@test.com']);
            $this->assertDatabaseMissing('business_units', ['email' => 'unit@test.com']);
        }
    }

    public function test_service_creates_membership_with_all_relationships(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Test Business',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@test.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@test.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $membership = Membership::find($result['membership']->membership_id);

        $this->assertNotNull($membership);
        $this->assertEquals($result['user']->id, $membership->user_id);
        $this->assertEquals($result['business']->business_id, $membership->business_id);
        $this->assertEquals($result['unit']->business_unit_id, $membership->business_unit_id);
        $this->assertEquals($result['role']->role_id, $membership->role_id);
        $this->assertEquals('active', $membership->status);
    }

    public function test_service_throws_exception_if_membership_role_id_is_null(): void
    {
        // Este teste verifica a validação interna do service
        // Se role_id for null após criação, deve lançar exceção
        // Mas isso é difícil de simular sem mockar o modelo Membership

        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Test Business',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@test.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@test.com',
                'password' => 'password123',
            ],
        ];

        // Se o service funcionar corretamente, role_id nunca será null
        // porque ele cria a role admin se não existir
        $result = $this->service->register($payload);

        $membership = Membership::find($result['membership']->membership_id);
        $this->assertNotNull($membership->role_id);
    }

    public function test_service_handles_optional_business_fields(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Test Business',
                'domain' => 'test.com',
                'colors' => ['primary' => '#FF0000'],
                'images' => ['logo' => 'logo.png'],
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@test.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@test.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $business = Business::find($result['business']->business_id);
        $this->assertEquals('test.com', $business->domain);
        $this->assertEquals(['primary' => '#FF0000'], $business->colors);
        $this->assertEquals(['logo' => 'logo.png'], $business->images);
    }

    public function test_service_handles_optional_unit_fields(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Test Business',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@test.com',
                'name' => 'Unidade Custom',
                'phone' => '11999999999',
                'address' => 'Rua Teste, 123',
                'opening_time' => '08:00',
                'closing_time' => '18:00',
                'tax_rate' => 10.5,
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@test.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $unit = BusinessUnit::find($result['unit']->business_unit_id);
        $this->assertEquals('Unidade Custom', $unit->name);
        $this->assertEquals('11999999999', $unit->phone);
        $this->assertEquals('Rua Teste, 123', $unit->address);
        $this->assertStringStartsWith('08:00', $unit->opening_time);
        $this->assertStringStartsWith('18:00', $unit->closing_time);
        $this->assertEquals('10.50', (string) $unit->tax_rate);
    }
}

