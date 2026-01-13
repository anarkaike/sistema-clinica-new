<?php

namespace Tests\Unit\Services;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\Membership;
use App\Models\Role;
use App\Models\User;
use App\Services\BusinessRegistrationService;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Tests\TestCase;

class BusinessRegistrationServiceTest extends TestCase
{
    use RefreshesPostgresDatabase;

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

    public function test_register_uses_market_vertical_id_from_payload(): void
    {
        $mv1 = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $mv2 = \App\Models\MarketVertical::factory()->create(['key' => 'estetica']);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv2->market_vertical_id;

        $result = $this->service->register($payload);

        $this->assertEquals($mv2->market_vertical_id, $result['business']->market_vertical_id);
    }

    public function test_register_handles_business_domain(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        $payload['business']['domain'] = 'custom-domain.com';

        $result = $this->service->register($payload);

        $this->assertEquals('custom-domain.com', $result['business']->domain);
    }

    public function test_register_handles_business_colors_and_images(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        $payload['business']['colors'] = ['primary' => '#FF0000', 'secondary' => '#00FF00'];
        $payload['business']['images'] = ['logo' => 'logo.png', 'banner' => 'banner.png'];

        $result = $this->service->register($payload);

        $this->assertEquals(['primary' => '#FF0000', 'secondary' => '#00FF00'], $result['business']->colors);
        $this->assertEquals(['logo' => 'logo.png', 'banner' => 'banner.png'], $result['business']->images);
    }

    public function test_register_handles_unit_address(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        $payload['unit']['address'] = 'Rua Teste, 123';

        $result = $this->service->register($payload);

        $this->assertEquals('Rua Teste, 123', $result['unit']->address);
    }

    public function test_register_handles_unit_opening_and_closing_time(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        $payload['unit']['opening_time'] = '08:00';
        $payload['unit']['closing_time'] = '20:00';

        $result = $this->service->register($payload);

        $this->assertStringStartsWith('08:00', $result['unit']->opening_time);
        $this->assertStringStartsWith('20:00', $result['unit']->closing_time);
    }

    public function test_register_handles_unit_tax_rate(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        $payload['unit']['tax_rate'] = 15.5;

        $result = $this->service->register($payload);

        $this->assertEquals('15.50', $result['unit']->tax_rate);
    }

    public function test_register_handles_null_plan_id(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        unset($payload['business']['plan_id']);

        $result = $this->service->register($payload);

        $this->assertNull($result['business']->plan_id);
    }

    public function test_register_accepts_valid_plan_id(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $plan = \App\Models\Plan::factory()->create();
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        $payload['business']['plan_id'] = $plan->plan_id;

        $result = $this->service->register($payload);

        $this->assertEquals($plan->plan_id, $result['business']->plan_id);
    }

    public function test_register_handles_complex_colors_structure(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        $payload['business']['colors'] = [
            'primary' => '#FF0000',
            'secondary' => '#00FF00',
            'accent' => [
                'main' => '#0000FF',
                'hover' => '#0000AA',
                'active' => '#0000CC',
            ],
            'text' => [
                'primary' => '#000000',
                'secondary' => '#666666',
            ],
        ];

        $result = $this->service->register($payload);

        $this->assertIsArray($result['business']->colors);
        $this->assertEquals('#FF0000', $result['business']->colors['primary']);
        $this->assertEquals('#0000FF', $result['business']->colors['accent']['main']);
    }

    public function test_register_validates_all_required_fields(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;

        $result = $this->service->register($payload);

        $this->assertNotNull($result['business']->name);
        $this->assertNotNull($result['unit']->email);
        $this->assertNotNull($result['user']->name);
        $this->assertNotNull($result['user']->email);
        $this->assertNotNull($result['user']->password);
        $this->assertNotNull($result['membership']->status);
        $this->assertNotEmpty($result['business']->slug);
    }

    public function test_register_handles_empty_string_values(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        $payload['unit']['phone'] = '';
        $payload['unit']['address'] = '';

        $result = $this->service->register($payload);

        $this->assertInstanceOf(BusinessUnit::class, $result['unit']);
        $this->assertEmpty($result['unit']->phone);
        $this->assertEmpty($result['unit']->address);
    }

    public function test_register_handles_timezone_variations(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        $payload['unit']['timezone'] = 'America/New_York';

        $result = $this->service->register($payload);

        $this->assertEquals('America/New_York', $result['unit']->timezone);
    }

    public function test_register_handles_currency_variations(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        $payload['unit']['currency'] = 'USD';

        $result = $this->service->register($payload);

        $this->assertEquals('USD', $result['unit']->currency);
    }

    public function test_register_handles_decimal_tax_rate(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        $payload['unit']['tax_rate'] = 18.5;

        $result = $this->service->register($payload);

        $this->assertEquals('18.50', (string) $result['unit']->tax_rate);
    }

    public function test_register_creates_membership_with_correct_relationships(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;

        $result = $this->service->register($payload);

        $membership = $result['membership'];
        $this->assertNotNull($membership->user_id);
        $this->assertNotNull($membership->business_id);
        $this->assertNotNull($membership->business_unit_id);
        $this->assertNotNull($membership->role_id);
        $this->assertEquals($result['user']->id, $membership->user_id);
        $this->assertEquals($result['business']->business_id, $membership->business_id);
        $this->assertEquals($result['unit']->business_unit_id, $membership->business_unit_id);
        $this->assertEquals($result['role']->role_id, $membership->role_id);
    }

    public function test_register_handles_long_business_name(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        $payload['business']['name'] = str_repeat('A', 255);

        $result = $this->service->register($payload);

        $this->assertEquals(str_repeat('A', 255), $result['business']->name);
    }

    public function test_register_validates_user_password_is_hashed(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        $plainPassword = 'password123';

        $result = $this->service->register($payload);

        $this->assertNotEquals($plainPassword, $result['user']->password);
        $this->assertTrue(\Illuminate\Support\Facades\Hash::check($plainPassword, $result['user']->password));
    }

    public function test_register_handles_business_with_all_optional_fields(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        $payload['business']['domain'] = 'example.com';
        $payload['business']['slug'] = 'custom-slug';
        $payload['business']['colors'] = ['primary' => '#FF0000'];
        $payload['business']['images'] = ['logo' => 'logo.png'];

        $result = $this->service->register($payload);

        $this->assertEquals('example.com', $result['business']->domain);
        $this->assertEquals('custom-slug', $result['business']->slug);
        $this->assertIsArray($result['business']->colors);
        $this->assertIsArray($result['business']->images);
    }

    public function test_register_handles_complex_images_structure(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        $payload['business']['images'] = [
            'logo' => 'logo.png',
            'banner' => 'banner.jpg',
            'favicon' => 'favicon.ico',
            'social' => [
                'facebook' => 'fb.png',
                'instagram' => 'ig.png',
            ],
        ];

        $result = $this->service->register($payload);

        $this->assertIsArray($result['business']->images);
        $this->assertEquals('logo.png', $result['business']->images['logo']);
        $this->assertEquals('fb.png', $result['business']->images['social']['facebook']);
    }

    public function test_register_handles_all_unit_optional_fields(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        $payload['unit'] = [
            'email' => 'matriz@test.com',
            'name' => 'Unidade Completa',
            'phone' => '11999999999',
            'address' => 'Rua Teste, 123, Bairro Teste, Cidade Teste',
            'timezone' => 'America/New_York',
            'opening_time' => '08:00',
            'closing_time' => '20:00',
            'currency' => 'USD',
            'tax_rate' => 20.5,
        ];

        $result = $this->service->register($payload);

        $this->assertEquals('Unidade Completa', $result['unit']->name);
        $this->assertEquals('11999999999', $result['unit']->phone);
        $this->assertEquals('Rua Teste, 123, Bairro Teste, Cidade Teste', $result['unit']->address);
        $this->assertEquals('America/New_York', $result['unit']->timezone);
        $this->assertStringStartsWith('08:00', $result['unit']->opening_time);
        $this->assertStringStartsWith('20:00', $result['unit']->closing_time);
        $this->assertEquals('USD', $result['unit']->currency);
        $this->assertEquals('20.50', $result['unit']->tax_rate);
    }

    public function test_register_handles_minimal_payload(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = [
            'business' => [
                'name' => 'Minimal Business',
                'market_vertical_id' => $mv->market_vertical_id,
            ],
            'unit' => [
                'email' => 'minimal@test.com',
            ],
            'user' => [
                'name' => 'Minimal User',
                'email' => 'minimal@user.com',
                'password' => 'password123',
            ],
        ];

        $result = $this->service->register($payload);

        $this->assertInstanceOf(Business::class, $result['business']);
        $this->assertInstanceOf(BusinessUnit::class, $result['unit']);
        $this->assertInstanceOf(User::class, $result['user']);
        $this->assertEquals('Minimal Business', $result['business']->name);
        $this->assertEquals('minimal-business', $result['business']->slug);
        $this->assertEquals('Matriz', $result['unit']->name);
    }

    public function test_register_handles_special_characters_in_name(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        $payload['business']['name'] = 'Empresa & Cia. Ltda. - Filial 1';
        unset($payload['business']['slug']);

        $result = $this->service->register($payload);

        $this->assertNotEmpty($result['business']->slug);
        $this->assertStringNotContainsString('&', $result['business']->slug);
        $this->assertStringNotContainsString('.', $result['business']->slug);
    }

    public function test_register_handles_unicode_characters(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        $payload['business']['name'] = 'Empresa São José';
        $payload['user']['name'] = 'José da Silva';
        unset($payload['business']['slug']);

        $result = $this->service->register($payload);

        $this->assertEquals('Empresa São José', $result['business']->name);
        $this->assertEquals('José da Silva', $result['user']->name);
        $this->assertNotEmpty($result['business']->slug);
    }

    public function test_register_rolls_back_on_user_creation_failure(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        $payload['user']['email'] = null;

        $businessCountBefore = Business::count();
        $unitCountBefore = BusinessUnit::count();
        $userCountBefore = User::count();

        try {
            $this->service->register($payload);
            $this->fail('Expected exception was not thrown');
        } catch (\Exception $e) {
            // Expected exception - rollback should have occurred
        }

        // Usar nova conexão para evitar transação abortada
        \DB::reconnect();

        $this->assertEquals($businessCountBefore, Business::count());
        $this->assertEquals($unitCountBefore, BusinessUnit::count());
        $this->assertEquals($userCountBefore, User::count());
    }

    public function test_register_handles_existing_market_vertical_with_different_key(): void
    {
        $mv1 = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $mv2 = \App\Models\MarketVertical::factory()->create(['key' => 'estetica']);

        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv2->market_vertical_id;

        $result = $this->service->register($payload);

        $this->assertEquals($mv2->market_vertical_id, $result['business']->market_vertical_id);
    }

    public function test_register_creates_membership_with_correct_foreign_keys(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;

        $result = $this->service->register($payload);

        $membership = $result['membership'];
        $this->assertEquals($result['user']->id, $membership->user_id);
        $this->assertEquals($result['business']->business_id, $membership->business_id);
        $this->assertEquals($result['unit']->business_unit_id, $membership->business_unit_id);
        $this->assertEquals($result['role']->role_id, $membership->role_id);
        $this->assertDatabaseHas('memberships', [
            'user_id' => $result['user']->id,
            'business_id' => $result['business']->business_id,
            'business_unit_id' => $result['unit']->business_unit_id,
            'role_id' => $result['role']->role_id,
            'status' => 'active',
        ]);
    }

    public function test_register_handles_extremely_long_business_name(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        $payload['business']['name'] = str_repeat('A', 255); // VARCHAR(255) limit

        $result = $this->service->register($payload);

        $this->assertEquals(255, strlen($result['business']->name));
    }

    public function test_register_handles_special_characters_in_all_fields(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = [
            'business' => [
                'name' => 'Empresa & Cia. Ltda. - "Especial"',
                'market_vertical_id' => $mv->market_vertical_id,
                'domain' => 'empresa-especial.com.br',
            ],
            'unit' => [
                'name' => 'Unidade "Principal"',
                'email' => 'principal+teste@empresa.com',
                'address' => 'Rua dos Testes, 123 - Apto. 45',
            ],
            'user' => [
                'name' => 'José "João" da Silva',
                'email' => 'jose+teste@empresa.com',
                'password' => 'senha@123#especial',
            ],
        ];

        $result = $this->service->register($payload);

        $this->assertEquals('Empresa & Cia. Ltda. - "Especial"', $result['business']->name);
        $this->assertEquals('Unidade "Principal"', $result['unit']->name);
        $this->assertEquals('José "João" da Silva', $result['user']->name);
    }

    public function test_register_handles_zero_tax_rate(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        $payload['unit']['tax_rate'] = 0;

        $result = $this->service->register($payload);

        $this->assertEquals('0.00', (string) $result['unit']->tax_rate);
    }

    public function test_register_handles_very_high_tax_rate(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $payload = $this->getPayload();
        $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
        $payload['unit']['tax_rate'] = 99.99;

        $result = $this->service->register($payload);

        $this->assertEquals('99.99', (string) $result['unit']->tax_rate);
    }

    public function test_register_handles_all_timezones(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);
        $timezones = ['America/Sao_Paulo', 'America/New_York', 'Europe/London', 'Asia/Tokyo', 'Australia/Sydney'];

        foreach ($timezones as $index => $timezone) {
            $payload = $this->getPayload();
            $payload['business']['market_vertical_id'] = $mv->market_vertical_id;
            $payload['business']['name'] = 'Test Business '.$timezone;
            $payload['business']['slug'] = Str::slug($payload['business']['name']).'-'.$index;
            $payload['business']['domain'] = 'test-'.$index.'-'.$timezone;
            $payload['unit']['email'] = "test-{$timezone}@test.com";
            $payload['user']['email'] = "user-{$timezone}@test.com";
            $payload['unit']['timezone'] = $timezone;

            $result = $this->service->register($payload);

            $this->assertEquals($timezone, $result['unit']->timezone);
        }
    }

    public function test_register_handles_multiple_registrations_sequentially(): void
    {
        $mv = \App\Models\MarketVertical::factory()->create(['key' => 'healthcare']);

        for ($i = 1; $i <= 5; $i++) {
            $payload = [
                'business' => [
                    'name' => "Empresa {$i}",
                    'market_vertical_id' => $mv->market_vertical_id,
                ],
                'unit' => [
                    'email' => "empresa{$i}@test.com",
                ],
                'user' => [
                    'name' => "Admin {$i}",
                    'email' => "admin{$i}@test.com",
                    'password' => 'senha123',
                ],
            ];

            $result = $this->service->register($payload);

            $this->assertEquals("Empresa {$i}", $result['business']->name);
            $this->assertEquals("empresa{$i}@test.com", $result['unit']->email);
        }

        $this->assertEquals(5, Business::count());
        $this->assertEquals(5, BusinessUnit::count());
        $this->assertEquals(5, User::count());
    }
}
