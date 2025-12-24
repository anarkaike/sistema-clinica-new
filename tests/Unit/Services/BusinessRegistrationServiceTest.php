<?php

namespace Tests\Unit\Services;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\Membership;
use App\Models\Role;
use App\Models\User;
use App\Services\BusinessRegistrationService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class BusinessRegistrationServiceTest extends TestCase
{
    use RefreshDatabase;

    protected BusinessRegistrationService $service;

    protected function setUp(): void
    {
        parent::setUp();
        $this->service = new BusinessRegistrationService;
    }

    protected function getPayload(): array
    {
        return [
            'business' => [
                'name' => 'Test Business',
                'domain' => 'test',
                'slug' => 'test-business',
            ],
            'unit' => [
                'name' => 'Matriz',
                'email' => 'matriz@test.com',
                'phone' => '123456789',
            ],
            'user' => [
                'name' => 'Admin User',
                'email' => 'admin@test.com',
                'password' => 'password123',
            ],
        ];
    }

    public function test_register_creates_business_successfully(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create([
            'key' => 'healthcare',
        ]);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;

        $result = $this->service->register($payload);

        $this->assertInstanceOf(Business::class, $result['business']);
        $this->assertEquals('Test Business', $result['business']->name);
        $this->assertDatabaseHas('businesses', [
            'business_id' => $result['business']->business_id,
            'name' => 'Test Business',
        ]);
    }

    public function test_register_creates_business_unit(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create([
            'key' => 'healthcare',
        ]);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;

        $result = $this->service->register($payload);

        $this->assertInstanceOf(BusinessUnit::class, $result['unit']);
        $this->assertEquals('Matriz', $result['unit']->name);
        $this->assertEquals('matriz@test.com', $result['unit']->email);
        $this->assertDatabaseHas('business_units', [
            'business_unit_id' => $result['unit']->business_unit_id,
            'business_id' => $result['business']->business_id,
        ]);
    }

    public function test_register_creates_user_with_hashed_password(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create([
            'key' => 'healthcare',
        ]);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;

        $result = $this->service->register($payload);

        $this->assertInstanceOf(User::class, $result['user']);
        $this->assertEquals('Admin User', $result['user']->name);
        $this->assertEquals('admin@test.com', $result['user']->email);
        $this->assertTrue(Hash::check('password123', $result['user']->password));
    }

    public function test_register_creates_membership_with_admin_role(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create([
            'key' => 'healthcare',
        ]);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;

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
        $mv = \App\Models\MarketVertical::factory()->create([
            'key' => 'healthcare',
        ]);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;

        $this->assertDatabaseMissing('roles', ['slug' => 'admin']);

        $result = $this->service->register($payload);

        $this->assertInstanceOf(Role::class, $result['role']);
        $this->assertEquals('admin', $result['role']->slug);
        $this->assertDatabaseHas('roles', ['slug' => 'admin']);
    }

    public function test_register_uses_existing_role(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create([
            'key' => 'healthcare',
        ]);
        $existingRole = Role::factory()->create(['slug' => 'admin']);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;

        $result = $this->service->register($payload);

        $this->assertEquals($existingRole->role_id, $result['role']->role_id);
        $this->assertEquals(1, Role::where('slug', 'admin')->count());
    }

    public function test_register_creates_market_vertical_if_not_exists(): void
    {
        $payload = $this->getPayload();

        $this->assertDatabaseMissing('market_verticals', ['key' => 'healthcare']);

        $result = $this->service->register($payload);

        $this->assertDatabaseHas('market_verticals', ['key' => 'healthcare']);
        $this->assertNotNull($result['business']->market_vertical_id);
    }

    public function test_register_uses_existing_market_vertical(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create([
            'key' => 'healthcare',
        ]);
        $payload = $this->getPayload();

        $result = $this->service->register($payload);

        $this->assertEquals($mv->market_vertical_id, $result['business']->market_vertical_id);
    }

    public function test_register_validates_plan_id(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create([
            'key' => 'healthcare',
        ]);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        $payload['business']['plan_id'] = 99999;

        $this->expectException(\InvalidArgumentException::class);
        $this->expectExceptionMessage('Invalid plan_id');

        $this->service->register($payload);
    }

    public function test_register_uses_slug_from_payload(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create([
            'key' => 'healthcare',
        ]);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        $payload['business']['slug'] = 'custom-slug';

        $result = $this->service->register($payload);

        $this->assertEquals('custom-slug', $result['business']->slug);
    }

    public function test_register_generates_slug_from_name(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create([
            'key' => 'healthcare',
        ]);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        unset($payload['business']['slug']);

        $result = $this->service->register($payload);

        $this->assertEquals('test-business', $result['business']->slug);
    }

    public function test_register_rolls_back_all_on_failure(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create([
            'key' => 'healthcare',
        ]);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        $payload['business']['plan_id'] = 99999;

        $businessCountBefore = Business::count();
        $userCountBefore = User::count();

        try {
            $this->service->register($payload);
        } catch (\InvalidArgumentException $e) {
            // Expected exception
        }

        $this->assertEquals($businessCountBefore, Business::count());
        $this->assertEquals($userCountBefore, User::count());
    }

    public function test_register_handles_default_unit_values(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create([
            'key' => 'healthcare',
        ]);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        unset($payload['unit']['name']);
        unset($payload['unit']['phone']);

        $result = $this->service->register($payload);

        $this->assertEquals('Matriz', $result['unit']->name);
        $this->assertNull($result['unit']->phone);
        $this->assertEquals('America/Sao_Paulo', $result['unit']->timezone);
        $this->assertEquals('BRL', $result['unit']->currency);
    }

    public function test_register_returns_complete_structure(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create([
            'key' => 'healthcare',
        ]);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;

        $result = $this->service->register($payload);

        $this->assertArrayHasKey('user', $result);
        $this->assertArrayHasKey('business', $result);
        $this->assertArrayHasKey('unit', $result);
        $this->assertArrayHasKey('membership', $result);
        $this->assertArrayHasKey('role', $result);
    }
}
