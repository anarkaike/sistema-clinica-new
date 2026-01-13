<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class UserControllerCreateTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function bootTenant(): array
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $user = User::factory()->create(['business_id' => $business->business_id]);
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => null]);
        $token = $user->createToken('test')->plainTextToken;

        return compact('mv', 'plan', 'business', 'user', 'role', 'token');
    }

    public function test_store_creates_membership_via_observer_with_header_only(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'name' => 'Novo Usuário Header',
            'email' => 'novo_header@example.com',
            'password' => 'senha123456',
            // business_id não enviado no payload
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/users', $payload);

        $res->assertStatus(201);
        $data = $res->json('data');
        $userId = $data['id'];

        // Verificar que membership foi criada pelo observer usando o contexto do header
        $this->assertDatabaseHas('memberships', [
            'user_id' => $userId,
            'business_id' => $ctx['business']->business_id,
        ]);
    }

    public function test_store_fails_for_user_not_in_business(): void
    {
        $ctx = $this->bootTenant();

        // Criar outro usuário que não está no business
        $outsider = User::factory()->create();
        $token = $outsider->createToken('test')->plainTextToken;

        $payload = [
            'name' => 'Intruder',
            'email' => 'intruder@example.com',
            'password' => 'senha123456',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$token)
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/users', $payload);

        $res->assertStatus(403);
    }

    public function test_store_creates_user_with_valid_data(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
            'password' => 'senha123456',
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/users', $payload);

        $res->assertStatus(201);
        $data = $res->json('data');
        $this->assertEquals('Novo Usuário', $data['name']);
        $this->assertEquals('novo@example.com', $data['email']);
        $this->assertArrayNotHasKey('password', $data);

        // Verificar que usuário foi criado no banco
        $this->assertDatabaseHas('users', [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
        ]);

        // Verificar que password foi hasheado
        $user = User::where('email', 'novo@example.com')->first();
        $this->assertTrue(Hash::check('senha123456', $user->password));
    }

    public function test_store_requires_authentication(): void
    {
        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
            'password' => 'senha123456',
        ];

        $res = $this->postJson('/api/v1/users', $payload);
        $res->assertStatus(401);
    }

    public function test_store_validates_required_fields(): void
    {
        $ctx = $this->bootTenant();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/users', []);

        $res->assertStatus(422);
        $errors = $res->json('errors');
        $this->assertArrayHasKey('name', $errors);
        $this->assertArrayHasKey('email', $errors);
        $this->assertArrayHasKey('password', $errors);
    }

    public function test_store_validates_email_format(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'email-invalido',
            'password' => 'senha123456',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/users', $payload);

        $res->assertStatus(422);
        $errors = $res->json('errors');
        $this->assertArrayHasKey('email', $errors);
    }

    public function test_store_validates_email_uniqueness(): void
    {
        $ctx = $this->bootTenant();
        $existingUser = User::factory()->create(['email' => 'existente@example.com']);

        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'existente@example.com',
            'password' => 'senha123456',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/users', $payload);

        $res->assertStatus(422);
        $errors = $res->json('errors');
        $this->assertArrayHasKey('email', $errors);
    }

    public function test_store_validates_password_min_length(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
            'password' => '1234567', // Menos de 8 caracteres
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/users', $payload);

        $res->assertStatus(422);
        $errors = $res->json('errors');
        $this->assertArrayHasKey('password', $errors);
    }

    public function test_store_validates_cpf_format(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
            'password' => 'senha123456',
            'cpf' => '123', // CPF inválido (deve ter 11 dígitos)
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/users', $payload);

        $res->assertStatus(422);
        $errors = $res->json('errors');
        $this->assertArrayHasKey('cpf', $errors);
    }

    public function test_store_validates_cpf_uniqueness(): void
    {
        $ctx = $this->bootTenant();
        $existingUser = User::factory()->create(['cpf' => '12345678901']);

        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
            'password' => 'senha123456',
            'cpf' => '12345678901',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/users', $payload);

        $res->assertStatus(422);
        $errors = $res->json('errors');
        $this->assertArrayHasKey('cpf', $errors);
    }

    public function test_store_creates_user_with_optional_fields(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
            'password' => 'senha123456',
            'full_name' => 'Novo Usuário Completo',
            'phone' => '+5511999999999',
            'cpf' => '12345678901',
            'birth_date' => '1990-01-01',
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/users', $payload);

        $res->assertStatus(201);
        $data = $res->json('data');
        $this->assertEquals('Novo Usuário Completo', $data['full_name']);
        $this->assertEquals('+5511999999999', $data['phone']);
        $this->assertEquals('12345678901', $data['cpf']);
        $this->assertEquals('1990-01-01', $data['birth_date']);

        $this->assertDatabaseHas('users', [
            'email' => 'novo@example.com',
            'full_name' => 'Novo Usuário Completo',
            'phone' => '+5511999999999',
        ]);
    }

    public function test_store_creates_membership_via_observer(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
            'password' => 'senha123456',
            'business_id' => $ctx['business']->business_id, // Passar business_id para o observer criar membership
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/users', $payload);

        $res->assertStatus(201);
        $data = $res->json('data');
        $userId = $data['id'];

        // Verificar que membership foi criada pelo observer
        $this->assertDatabaseHas('memberships', [
            'user_id' => $userId,
            'business_id' => $ctx['business']->business_id,
        ]);
    }
}
