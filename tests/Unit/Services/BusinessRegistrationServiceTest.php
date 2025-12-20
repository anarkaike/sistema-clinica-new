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

    public function test_register_creates_all_entities_with_valid_payload(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Nova Clínica',
                'market_vertical_id' => $mv->market_vertical_id,
                'plan_id' => $plan->plan_id,
            ],
            'unit' => [
                'name' => 'Matriz',
                'email' => 'matriz@novaclinica.com',
                'phone' => '11999999999',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@novaclinica.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $this->assertArrayHasKey('user', $result);
        $this->assertArrayHasKey('business', $result);
        $this->assertArrayHasKey('unit', $result);
        $this->assertArrayHasKey('membership', $result);
        $this->assertArrayHasKey('role', $result);

        $this->assertInstanceOf(User::class, $result['user']);
        $this->assertInstanceOf(Business::class, $result['business']);
        $this->assertInstanceOf(BusinessUnit::class, $result['unit']);
        $this->assertInstanceOf(Membership::class, $result['membership']);
        $this->assertInstanceOf(Role::class, $result['role']);

        $this->assertDatabaseHas('businesses', ['name' => 'Nova Clínica']);
        $this->assertDatabaseHas('business_units', ['email' => 'matriz@novaclinica.com']);
        $this->assertDatabaseHas('users', ['email' => 'admin@novaclinica.com']);
    }

    public function test_register_creates_admin_role_if_not_exists(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Clínica Teste',
                'market_vertical_id' => $mv->market_vertical_id,
            ],
            'unit' => [
                'email' => 'teste@clinica.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@clinica.com',
                'password' => 'password123',
            ],
        ];

        $this->assertDatabaseMissing('roles', ['slug' => 'admin']);

        $result = $this->service->register($payload);

        $this->assertDatabaseHas('roles', ['slug' => 'admin']);
        $this->assertEquals('admin', $result['role']->slug);
    }

    public function test_register_uses_existing_admin_role(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $existingRole = Role::factory()->create(['slug' => 'admin']);

        $payload = [
            'business' => [
                'name' => 'Clínica Teste',
                'market_vertical_id' => $mv->market_vertical_id,
            ],
            'unit' => [
                'email' => 'teste@clinica.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@clinica.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $this->assertEquals($existingRole->role_id, $result['role']->role_id);
        $this->assertEquals(1, Role::where('slug', 'admin')->count());
    }

    public function test_register_creates_market_vertical_if_not_exists(): void
    {
        $plan = Plan::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Clínica Teste',
            ],
            'unit' => [
                'email' => 'teste@clinica.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@clinica.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $this->assertNotNull($result['business']->market_vertical_id);
        $this->assertDatabaseHas('market_verticals', ['key' => 'healthcare']);
    }

    public function test_register_throws_exception_with_invalid_plan_id(): void
    {
        $mv = MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Clínica Teste',
                'market_vertical_id' => $mv->market_vertical_id,
                'plan_id' => 99999,
            ],
            'unit' => [
                'email' => 'teste@clinica.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@clinica.com',
                'password' => 'password123',
            ],
        ];

        $this->expectException(\InvalidArgumentException::class);
        $this->expectExceptionMessage('Invalid plan_id');

        $this->service->register($payload);
    }

    public function test_register_uses_default_values_when_not_provided(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Clínica Teste',
                'market_vertical_id' => $mv->market_vertical_id,
            ],
            'unit' => [
                'email' => 'teste@clinica.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@clinica.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $this->assertEquals('Matriz', $result['unit']->name);
        $this->assertEquals('America/Sao_Paulo', $result['unit']->timezone);
        $this->assertEquals('BRL', $result['unit']->currency);
        $this->assertNotNull($result['business']->slug);
    }

    public function test_register_creates_membership_with_correct_relationships(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Clínica Teste',
                'market_vertical_id' => $mv->market_vertical_id,
            ],
            'unit' => [
                'email' => 'teste@clinica.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@clinica.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $membership = $result['membership'];
        $this->assertEquals($result['user']->id, $membership->user_id);
        $this->assertEquals($result['business']->business_id, $membership->business_id);
        $this->assertEquals($result['unit']->business_unit_id, $membership->business_unit_id);
        $this->assertEquals($result['role']->role_id, $membership->role_id);
        $this->assertEquals('active', $membership->status);
    }

    public function test_register_is_transactional(): void
    {
        $mv = MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Clínica Teste',
                'market_vertical_id' => $mv->market_vertical_id,
                'plan_id' => 99999,
            ],
            'unit' => [
                'email' => 'teste@clinica.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@clinica.com',
                'password' => 'password123',
            ],
        ];

        try {
            $this->service->register($payload);
        } catch (\Exception $e) {
        }

        $this->assertDatabaseMissing('businesses', ['name' => 'Clínica Teste']);
        $this->assertDatabaseMissing('users', ['email' => 'admin@clinica.com']);
    }
}
