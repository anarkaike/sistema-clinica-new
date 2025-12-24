<?php

namespace Tests\Unit\Services;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use App\Services\BusinessRegistrationService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class BusinessRegistrationServiceTest extends TestCase
{
    use RefreshDatabase;

    protected BusinessRegistrationService $service;

    protected function setUp(): void
    {
        parent::setUp();
        $this->service = new BusinessRegistrationService();
    }

    public function test_register_creates_business_successfully(): void
    {
        $payload = [
            'business' => [
                'name' => 'Nova Empresa',
                'slug' => 'nova-empresa',
            ],
            'unit' => [
                'name' => 'Matriz',
                'email' => 'matriz@empresa.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@empresa.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $this->assertInstanceOf(Business::class, $result['business']);
        $this->assertEquals('Nova Empresa', $result['business']->name);
        $this->assertEquals('nova-empresa', $result['business']->slug);
        $this->assertDatabaseHas('businesses', [
            'name' => 'Nova Empresa',
            'slug' => 'nova-empresa',
        ]);
    }

    public function test_register_creates_business_unit(): void
    {
        $payload = [
            'business' => [
                'name' => 'Nova Empresa',
            ],
            'unit' => [
                'name' => 'Unidade Central',
                'email' => 'central@empresa.com',
                'phone' => '11999999999',
                'timezone' => 'America/Sao_Paulo',
                'currency' => 'BRL',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@empresa.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $this->assertInstanceOf(BusinessUnit::class, $result['unit']);
        $this->assertEquals('Unidade Central', $result['unit']->name);
        $this->assertEquals('central@empresa.com', $result['unit']->email);
        $this->assertEquals('11999999999', $result['unit']->phone);
        $this->assertEquals('America/Sao_Paulo', $result['unit']->timezone);
        $this->assertEquals('BRL', $result['unit']->currency);
        $this->assertEquals($result['business']->business_id, $result['unit']->business_id);
    }

    public function test_register_creates_user_with_hashed_password(): void
    {
        $payload = [
            'business' => [
                'name' => 'Nova Empresa',
            ],
            'unit' => [
                'name' => 'Matriz',
                'email' => 'matriz@empresa.com',
            ],
            'user' => [
                'name' => 'Admin User',
                'email' => 'admin@empresa.com',
                'password' => 'senha123',
            ],
        ];

        $result = $this->service->register($payload);

        $this->assertInstanceOf(User::class, $result['user']);
        $this->assertEquals('Admin User', $result['user']->name);
        $this->assertEquals('admin@empresa.com', $result['user']->email);
        $this->assertTrue(Hash::check('senha123', $result['user']->password));
        $this->assertNotEquals('senha123', $result['user']->password);
    }

    public function test_register_creates_membership_with_admin_role(): void
    {
        $payload = [
            'business' => [
                'name' => 'Nova Empresa',
            ],
            'unit' => [
                'name' => 'Matriz',
                'email' => 'matriz@empresa.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@empresa.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $this->assertInstanceOf(Membership::class, $result['membership']);
        $this->assertEquals($result['user']->id, $result['membership']->user_id);
        $this->assertEquals($result['business']->business_id, $result['membership']->business_id);
        $this->assertEquals($result['unit']->business_unit_id, $result['membership']->business_unit_id);
        $this->assertEquals($result['role']->role_id, $result['membership']->role_id);
        $this->assertEquals('active', $result['membership']->status);
    }

    public function test_register_creates_role_if_not_exists(): void
    {
        $payload = [
            'business' => [
                'name' => 'Nova Empresa',
            ],
            'unit' => [
                'name' => 'Matriz',
                'email' => 'matriz@empresa.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@empresa.com',
                'password' => 'password123',
            ],
        ];

        $this->assertDatabaseMissing('roles', ['slug' => 'admin']);

        $result = $this->service->register($payload);

        $this->assertInstanceOf(Role::class, $result['role']);
        $this->assertEquals('admin', $result['role']->slug);
        $this->assertEquals('Administrador', $result['role']->role_name);
        $this->assertDatabaseHas('roles', [
            'slug' => 'admin',
            'role_name' => 'Administrador',
        ]);
    }

    public function test_register_uses_existing_role_if_exists(): void
    {
        $existingRole = Role::create([
            'slug' => 'admin',
            'role_name' => 'Administrador Existente',
        ]);

        $payload = [
            'business' => [
                'name' => 'Nova Empresa',
            ],
            'unit' => [
                'name' => 'Matriz',
                'email' => 'matriz@empresa.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@empresa.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $this->assertEquals($existingRole->role_id, $result['role']->role_id);
        $this->assertEquals('Administrador Existente', $result['role']->role_name);
    }

    public function test_register_creates_market_vertical_if_not_exists(): void
    {
        DB::table('market_verticals')->truncate();

        $payload = [
            'business' => [
                'name' => 'Nova Empresa',
            ],
            'unit' => [
                'name' => 'Matriz',
                'email' => 'matriz@empresa.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@empresa.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $this->assertDatabaseHas('market_verticals', [
            'name' => 'Saude',
            'key' => 'healthcare',
            'is_active' => true,
        ]);

        $mv = DB::table('market_verticals')->where('key', 'healthcare')->first();
        $this->assertEquals($mv->market_vertical_id, $result['business']->market_vertical_id);
    }

    public function test_register_uses_existing_market_vertical_if_exists(): void
    {
        $existingMv = MarketVertical::create([
            'name' => 'Saude Existente',
            'key' => 'healthcare',
            'is_active' => true,
        ]);

        $payload = [
            'business' => [
                'name' => 'Nova Empresa',
            ],
            'unit' => [
                'name' => 'Matriz',
                'email' => 'matriz@empresa.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@empresa.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $this->assertEquals($existingMv->market_vertical_id, $result['business']->market_vertical_id);
    }

    public function test_register_uses_slug_from_payload(): void
    {
        $payload = [
            'business' => [
                'name' => 'Nova Empresa',
                'slug' => 'slug-personalizado',
            ],
            'unit' => [
                'name' => 'Matriz',
                'email' => 'matriz@empresa.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@empresa.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $this->assertEquals('slug-personalizado', $result['business']->slug);
    }

    public function test_register_generates_slug_from_name(): void
    {
        $payload = [
            'business' => [
                'name' => 'Empresa Teste Ltda',
            ],
            'unit' => [
                'name' => 'Matriz',
                'email' => 'matriz@empresa.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@empresa.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $this->assertEquals('empresa-teste-ltda', $result['business']->slug);
    }

    public function test_register_validates_plan_id(): void
    {
        $payload = [
            'business' => [
                'name' => 'Nova Empresa',
                'plan_id' => 99999,
            ],
            'unit' => [
                'name' => 'Matriz',
                'email' => 'matriz@empresa.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@empresa.com',
                'password' => 'password123',
            ],
        ];

        $this->expectException(\InvalidArgumentException::class);
        $this->expectExceptionMessage('Invalid plan_id');

        $this->service->register($payload);
    }

    public function test_register_accepts_valid_plan_id(): void
    {
        $plan = Plan::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Nova Empresa',
                'plan_id' => $plan->plan_id,
            ],
            'unit' => [
                'name' => 'Matriz',
                'email' => 'matriz@empresa.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@empresa.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $this->assertEquals($plan->plan_id, $result['business']->plan_id);
    }

    public function test_register_handles_null_plan_id(): void
    {
        $payload = [
            'business' => [
                'name' => 'Nova Empresa',
            ],
            'unit' => [
                'name' => 'Matriz',
                'email' => 'matriz@empresa.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@empresa.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $this->assertNull($result['business']->plan_id);
    }

    public function test_register_uses_default_unit_name(): void
    {
        $payload = [
            'business' => [
                'name' => 'Nova Empresa',
            ],
            'unit' => [
                'email' => 'matriz@empresa.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@empresa.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $this->assertEquals('Matriz', $result['unit']->name);
    }

    public function test_register_uses_default_timezone(): void
    {
        $payload = [
            'business' => [
                'name' => 'Nova Empresa',
            ],
            'unit' => [
                'name' => 'Matriz',
                'email' => 'matriz@empresa.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@empresa.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $this->assertEquals('America/Sao_Paulo', $result['unit']->timezone);
    }

    public function test_register_uses_default_currency(): void
    {
        $payload = [
            'business' => [
                'name' => 'Nova Empresa',
            ],
            'unit' => [
                'name' => 'Matriz',
                'email' => 'matriz@empresa.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@empresa.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $this->assertEquals('BRL', $result['unit']->currency);
    }

    public function test_register_creates_complete_business_structure(): void
    {
        $payload = [
            'business' => [
                'name' => 'Empresa Completa',
                'slug' => 'empresa-completa',
                'domain' => 'empresa.com',
                'colors' => ['primary' => '#FF0000'],
                'images' => ['logo' => 'logo.png'],
            ],
            'unit' => [
                'name' => 'Unidade Principal',
                'email' => 'principal@empresa.com',
                'phone' => '11999999999',
                'address' => 'Rua Teste, 123',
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

        $this->assertEquals('Empresa Completa', $result['business']->name);
        $this->assertEquals('Unidade Principal', $result['unit']->name);
        $this->assertEquals('Administrador', $result['user']->name);
        $this->assertEquals('active', $result['membership']->status);
    }

    public function test_register_rolls_back_on_error(): void
    {
        $payload = [
            'business' => [
                'name' => 'Nova Empresa',
                'plan_id' => 99999,
            ],
            'unit' => [
                'name' => 'Matriz',
                'email' => 'matriz@empresa.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@empresa.com',
                'password' => 'password123',
            ],
        ];

        $businessCountBefore = Business::count();
        $unitCountBefore = BusinessUnit::count();
        $userCountBefore = User::count();
        $membershipCountBefore = Membership::count();

        try {
            $this->service->register($payload);
            $this->fail('Expected InvalidArgumentException was not thrown');
        } catch (\InvalidArgumentException $e) {
            $this->assertEquals('Invalid plan_id', $e->getMessage());
        }

        $this->assertEquals($businessCountBefore, Business::count());
        $this->assertEquals($unitCountBefore, BusinessUnit::count());
        $this->assertEquals($userCountBefore, User::count());
        $this->assertEquals($membershipCountBefore, Membership::count());
    }

    public function test_register_handles_optional_business_fields(): void
    {
        $payload = [
            'business' => [
                'name' => 'Empresa Mínima',
            ],
            'unit' => [
                'name' => 'Matriz',
                'email' => 'matriz@empresa.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@empresa.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $this->assertNull($result['business']->domain);
        $this->assertNull($result['business']->plan_id);
        $this->assertNull($result['business']->colors);
        $this->assertNull($result['business']->images);
    }

    public function test_register_handles_optional_unit_fields(): void
    {
        $payload = [
            'business' => [
                'name' => 'Nova Empresa',
            ],
            'unit' => [
                'email' => 'matriz@empresa.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@empresa.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $this->assertEquals('Matriz', $result['unit']->name);
        $this->assertNull($result['unit']->phone);
        $this->assertNull($result['unit']->address);
        $this->assertNull($result['unit']->opening_time);
        $this->assertNull($result['unit']->closing_time);
        $this->assertNull($result['unit']->tax_rate);
    }
}

