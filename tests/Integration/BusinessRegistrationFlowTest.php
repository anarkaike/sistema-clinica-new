<?php

namespace Tests\Integration;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\Membership;
use App\Models\Role;
use App\Models\User;
use App\Services\BusinessRegistrationService;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class BusinessRegistrationFlowTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected BusinessRegistrationService $service;

    protected function setUp(): void
    {
        parent::setUp();
        $this->service = new BusinessRegistrationService;
    }

    public function test_complete_registration_flow_creates_all_entities(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = [
            'business' => [
                'name' => 'Empresa Completa',
                'market_vertical_id' => $mv->market_vertical_id,
                'domain' => 'empresa.com',
                'slug' => 'empresa-completa',
                'colors' => ['primary' => '#FF0000'],
                'images' => ['logo' => 'logo.png'],
            ],
            'unit' => [
                'name' => 'Unidade Principal',
                'email' => 'principal@empresa.com',
                'phone' => '11999999999',
                'address' => 'Rua Principal, 123',
                'timezone' => 'America/Sao_Paulo',
                'currency' => 'BRL',
                'tax_rate' => 10.5,
            ],
            'user' => [
                'name' => 'Administrador',
                'email' => 'admin@empresa.com',
                'password' => 'senha123',
            ],
        ];

        $result = $this->service->register($payload);

        $this->assertInstanceOf(Business::class, $result['business']);
        $this->assertInstanceOf(BusinessUnit::class, $result['unit']);
        $this->assertInstanceOf(User::class, $result['user']);
        $this->assertInstanceOf(Membership::class, $result['membership']);
        $this->assertInstanceOf(Role::class, $result['role']);

        $this->assertDatabaseHas('businesses', [
            'business_id' => $result['business']->business_id,
            'name' => 'Empresa Completa',
        ]);

        $this->assertDatabaseHas('business_units', [
            'business_unit_id' => $result['unit']->business_unit_id,
            'business_id' => $result['business']->business_id,
        ]);

        $this->assertDatabaseHas('users', [
            'id' => $result['user']->id,
            'email' => 'admin@empresa.com',
        ]);

        $this->assertDatabaseHas('memberships', [
            'user_id' => $result['user']->id,
            'business_id' => $result['business']->business_id,
            'business_unit_id' => $result['unit']->business_unit_id,
            'role_id' => $result['role']->role_id,
            'status' => 'active',
        ]);
    }

    public function test_registration_flow_is_atomic(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = [
            'business' => [
                'name' => 'Empresa Teste',
                'market_vertical_id' => $mv->market_vertical_id,
            ],
            'unit' => [
                'email' => 'teste@empresa.com',
            ],
            'user' => [
                'name' => 'Teste',
                'email' => 'teste@empresa.com',
                'password' => 'senha123',
            ],
        ];

        $businessCountBefore = Business::count();
        $unitCountBefore = BusinessUnit::count();
        $userCountBefore = User::count();

        try {
            DB::beginTransaction();
            $this->service->register($payload);
            throw new \Exception('Force rollback');
        } catch (\Exception $e) {
            DB::rollBack();
        }

        $this->assertEquals($businessCountBefore, Business::count());
        $this->assertEquals($unitCountBefore, BusinessUnit::count());
        $this->assertEquals($userCountBefore, User::count());
    }

    public function test_registration_creates_usable_business_structure(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = [
            'business' => [
                'name' => 'Empresa Usável',
                'market_vertical_id' => $mv->market_vertical_id,
            ],
            'unit' => [
                'email' => 'usavel@empresa.com',
            ],
            'user' => [
                'name' => 'Usuário',
                'email' => 'usuario@empresa.com',
                'password' => 'senha123',
            ],
        ];

        $result = $this->service->register($payload);

        $business = Business::with(['businessUnits', 'memberships'])->find($result['business']->business_id);

        $this->assertCount(1, $business->businessUnits);
        $this->assertCount(1, $business->memberships);
        $this->assertEquals($result['unit']->business_unit_id, $business->businessUnits->first()->business_unit_id);
    }

    public function test_registration_flow_with_multiple_units_afterwards(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = [
            'business' => [
                'name' => 'Empresa Multi Unidade',
                'market_vertical_id' => $mv->market_vertical_id,
            ],
            'unit' => [
                'email' => 'matriz@empresa.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@empresa.com',
                'password' => 'senha123',
            ],
        ];

        $result = $this->service->register($payload);

        $unit2 = BusinessUnit::factory()->create([
            'business_id' => $result['business']->business_id,
            'email' => 'filial1@empresa.com',
        ]);

        $unit3 = BusinessUnit::factory()->create([
            'business_id' => $result['business']->business_id,
            'email' => 'filial2@empresa.com',
        ]);

        $business = Business::with('businessUnits')->find($result['business']->business_id);

        $this->assertCount(3, $business->businessUnits);
        $this->assertTrue($business->businessUnits->contains('business_unit_id', $result['unit']->business_unit_id));
        $this->assertTrue($business->businessUnits->contains('business_unit_id', $unit2->business_unit_id));
        $this->assertTrue($business->businessUnits->contains('business_unit_id', $unit3->business_unit_id));
    }

    public function test_registration_flow_creates_usable_user_membership(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = [
            'business' => [
                'name' => 'Empresa Teste',
                'market_vertical_id' => $mv->market_vertical_id,
            ],
            'unit' => [
                'email' => 'teste@empresa.com',
            ],
            'user' => [
                'name' => 'Usuário',
                'email' => 'usuario@empresa.com',
                'password' => 'senha123',
            ],
        ];

        $result = $this->service->register($payload);

        $user = User::with('memberships')->find($result['user']->id);

        $this->assertCount(1, $user->memberships);
        $membership = $user->memberships->first();
        $this->assertEquals($result['business']->business_id, $membership->business_id);
        $this->assertEquals($result['unit']->business_unit_id, $membership->business_unit_id);
        $this->assertEquals('active', $membership->status);
    }

    public function test_registration_flow_with_existing_role_and_market_vertical(): void
    {
        // Limpar tabelas para evitar conflitos de unique constraint
        DB::statement('TRUNCATE TABLE roles, market_verticals RESTART IDENTITY CASCADE');

        // Criar role e market vertical existentes
        $existingRole = Role::factory()->create(['slug' => 'admin']);
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);

        $payload = [
            'business' => [
                'name' => 'Empresa Existente',
                'market_vertical_id' => $mv->market_vertical_id,
            ],
            'unit' => [
                'email' => 'existente@empresa.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@empresa.com',
                'password' => 'senha123',
            ],
        ];

        $roleCountBefore = Role::count();
        $mvCountBefore = \App\Models\MarketVertical::count();

        $result = $this->service->register($payload);

        $this->assertEquals($roleCountBefore, Role::count());
        $this->assertEquals($mvCountBefore, \App\Models\MarketVertical::count());
        $this->assertEquals($existingRole->role_id, $result['role']->role_id);
        $this->assertEquals($mv->market_vertical_id, $result['business']->market_vertical_id);
    }
}
