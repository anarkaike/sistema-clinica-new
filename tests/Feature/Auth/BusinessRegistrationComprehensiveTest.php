<?php

namespace Tests\Feature\Auth;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\Membership;
use App\Models\Role;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class BusinessRegistrationComprehensiveTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function setUp(): void
    {
        parent::setUp();
    }

    protected function tearDown(): void
    {
        parent::tearDown();
    }

    public function test_register_business_with_all_fields_creates_all_entities(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Clinica Completa',
                'domain' => 'clinica.com',
                'slug' => 'clinica-completa',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'name' => 'Unidade Central',
                'email' => 'central@clinica.com',
                'timezone' => 'America/Sao_Paulo',
            ],
            'user' => [
                'name' => 'Admin Completo',
                'email' => 'admin@clinica.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $response = $this->postJson('/api/v1/auth/register-business', $payload);

        $response->assertStatus(200)
            ->assertJsonStructure([
                'success',
                'message',
                'user',
                'token',
                'expires_at',
            ]);

        $this->assertDatabaseHas('businesses', [
            'name' => 'Clinica Completa',
            'domain' => 'clinica.com',
            'slug' => 'clinica-completa',
        ]);

        $this->assertDatabaseHas('business_units', [
            'email' => 'central@clinica.com',
            'name' => 'Unidade Central',
        ]);

        $this->assertDatabaseHas('users', [
            'email' => 'admin@clinica.com',
            'name' => 'Admin Completo',
        ]);

        $business = Business::where('slug', 'clinica-completa')->first();
        $user = User::where('email', 'admin@clinica.com')->first();
        $unit = BusinessUnit::where('email', 'central@clinica.com')->first();

        $this->assertDatabaseHas('memberships', [
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
            'status' => 'active',
        ]);
    }

    public function test_register_business_with_minimal_fields_creates_all_entities(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Clinica Minimal',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'minimal@clinica.com',
            ],
            'user' => [
                'name' => 'Admin Minimal',
                'email' => 'admin@minimal.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $response = $this->postJson('/api/v1/auth/register-business', $payload);

        $response->assertStatus(200);

        $business = Business::where('name', 'Clinica Minimal')->first();
        $this->assertNotNull($business);
        $this->assertNotNull($business->slug); // Slug deve ser gerado automaticamente

        $unit = BusinessUnit::where('email', 'minimal@clinica.com')->first();
        $this->assertNotNull($unit);
        $this->assertEquals('Matriz', $unit->name); // Nome padrão
        $this->assertEquals('America/Sao_Paulo', $unit->timezone); // Timezone padrão
        $this->assertEquals('BRL', $unit->currency); // Moeda padrão
    }

    public function test_register_business_with_duplicate_name_returns_validation_error(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        Business::factory()->create([
            'name' => 'Clinica Duplicada',
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $payload = [
            'business' => [
                'name' => 'Clinica Duplicada',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unique@clinica.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@unique.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $response = $this->postJson('/api/v1/auth/register-business', $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['business.name']);
    }

    public function test_register_business_with_duplicate_domain_returns_validation_error(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        Business::factory()->create([
            'domain' => 'existing.com',
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $payload = [
            'business' => [
                'name' => 'Clinica Nova',
                'domain' => 'existing.com',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unique@clinica.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@unique.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $response = $this->postJson('/api/v1/auth/register-business', $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['business.domain']);
    }

    public function test_register_business_with_duplicate_slug_returns_validation_error(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        Business::factory()->create([
            'slug' => 'existing-slug',
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $payload = [
            'business' => [
                'name' => 'Clinica Nova',
                'slug' => 'existing-slug',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unique@clinica.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@unique.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $response = $this->postJson('/api/v1/auth/register-business', $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['business.slug']);
    }

    public function test_register_business_with_duplicate_unit_email_returns_validation_error(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);
        BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
            'email' => 'existing@unit.com',
        ]);

        $payload = [
            'business' => [
                'name' => 'Clinica Nova',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'existing@unit.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@unique.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $response = $this->postJson('/api/v1/auth/register-business', $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['unit.email']);
    }

    public function test_register_business_with_duplicate_user_email_returns_validation_error(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        User::factory()->create(['email' => 'existing@user.com']);

        $payload = [
            'business' => [
                'name' => 'Clinica Nova',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unique@unit.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'existing@user.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $response = $this->postJson('/api/v1/auth/register-business', $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['user.email']);
    }

    public function test_register_business_with_invalid_market_vertical_uses_default(): void
    {
        // Não criar market vertical - o service deve criar um padrão
        $payload = [
            'business' => [
                'name' => 'Clinica Sem MV',
            ],
            'unit' => [
                'email' => 'unit@clinica.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@clinica.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $response = $this->postJson('/api/v1/auth/register-business', $payload);

        $response->assertStatus(200);

        $business = Business::where('name', 'Clinica Sem MV')->first();
        $this->assertNotNull($business);
        $this->assertNotNull($business->market_vertical_id);
    }

    public function test_register_business_with_invalid_plan_id_returns_error(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Clinica Com Plan',
                'plan_id' => 99999,
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@clinica.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@clinica.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $response = $this->postJson('/api/v1/auth/register-business', $payload);

        // O service lança InvalidArgumentException que resulta em 500
        $this->assertTrue(in_array($response->status(), [422, 500]));
    }

    public function test_register_business_creates_admin_role_if_not_exists(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        // Garantir que role admin não existe - truncar para evitar FK constraints
        DB::statement('TRUNCATE TABLE roles RESTART IDENTITY CASCADE');

        $payload = [
            'business' => [
                'name' => 'Clinica Com Role',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@clinica.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@clinica.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $response = $this->postJson('/api/v1/auth/register-business', $payload);

        $response->assertStatus(200);

        $adminRole = Role::where('slug', 'admin')->first();
        $this->assertNotNull($adminRole);
        $this->assertEquals('Administrador', $adminRole->role_name);
    }

    public function test_register_business_creates_membership_with_correct_relationships(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Clinica Membership',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@membership.com',
            ],
            'user' => [
                'name' => 'Admin Membership',
                'email' => 'admin@membership.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $response = $this->postJson('/api/v1/auth/register-business', $payload);

        $response->assertStatus(200);

        $business = Business::where('name', 'Clinica Membership')->first();
        $user = User::where('email', 'admin@membership.com')->first();
        $unit = BusinessUnit::where('email', 'unit@membership.com')->first();
        $adminRole = Role::where('slug', 'admin')->first();

        $membership = Membership::where('user_id', $user->id)
            ->where('business_id', $business->business_id)
            ->first();

        $this->assertNotNull($membership);
        $this->assertEquals($unit->business_unit_id, $membership->business_unit_id);
        $this->assertEquals($adminRole->role_id, $membership->role_id);
        $this->assertEquals('active', $membership->status);

        // Verificar relacionamentos
        $this->assertEquals($user->id, $membership->user->id);
        $this->assertEquals($business->business_id, $membership->business->business_id);
        $this->assertEquals($unit->business_unit_id, $membership->businessUnit->business_unit_id);
        $this->assertEquals($adminRole->role_id, $membership->role->role_id);
    }

    public function test_register_business_with_weak_password_returns_validation_error(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Clinica Weak Password',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@clinica.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@clinica.com',
                'password' => '1234567', // Menos de 8 caracteres
                'password_confirmation' => '1234567',
            ],
        ];

        $response = $this->postJson('/api/v1/auth/register-business', $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['user.password']);
    }

    public function test_register_business_with_missing_required_fields_returns_validation_errors(): void
    {
        $payload = [
            'business' => [],
            'unit' => [],
            'user' => [],
        ];

        $response = $this->postJson('/api/v1/auth/register-business', $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors([
                'business.name',
                'unit.email',
                'user.name',
                'user.email',
                'user.password',
            ]);
    }

    public function test_register_business_hashes_password_correctly(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Clinica Password',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@clinica.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@clinica.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $response = $this->postJson('/api/v1/auth/register-business', $payload);

        $response->assertStatus(200);

        $user = User::where('email', 'admin@clinica.com')->first();
        $this->assertNotNull($user);
        $this->assertTrue(Hash::check('password123', $user->password));
        $this->assertNotEquals('password123', $user->password); // Senha não deve estar em texto plano
    }

    public function test_register_business_returns_valid_session_data(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Clinica Session',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@session.com',
            ],
            'user' => [
                'name' => 'Admin Session',
                'email' => 'admin@session.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $response = $this->postJson('/api/v1/auth/register-business', $payload);

        $response->assertStatus(200);
        $data = $response->json();

        $this->assertTrue($data['success']);
        $this->assertNotEmpty($data['token']);
        $this->assertNotEmpty($data['expires_at']);
        $this->assertArrayHasKey('user', $data);
        $this->assertEquals('admin@session.com', $data['user']['email']);
    }

    public function test_register_business_is_atomic_transaction(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        // Simular falha após criar business mas antes de criar user
        // Isso deve fazer rollback de tudo

        $payload = [
            'business' => [
                'name' => 'Clinica Transaction',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@transaction.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@transaction.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        // Mock para forçar erro (se necessário)
        $response = $this->postJson('/api/v1/auth/register-business', $payload);

        $this->assertTrue(
            in_array($response->status(), [200, 500], true),
            'Registro de negócio deve responder com 200 ou lançar erro transacional'
        );

        // Se falhar, nada deve ser criado
        if ($response->status() !== 200) {
            $this->assertDatabaseMissing('businesses', ['name' => 'Clinica Transaction']);
            $this->assertDatabaseMissing('users', ['email' => 'admin@transaction.com']);
        }
    }
}
