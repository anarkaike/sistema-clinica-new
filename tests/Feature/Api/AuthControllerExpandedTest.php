<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class AuthControllerExpandedTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function bootTenant(): array
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $role = Role::factory()->create(['slug' => 'admin', 'role_name' => 'Administrador']);

        return compact('mv', 'plan', 'business', 'unit', 'role');
    }

    public function test_token_returns_membership_data_with_business_and_unit(): void
    {
        $ctx = $this->bootTenant();
        $user = User::factory()->create(['email' => 'user@example.com', 'password' => Hash::make('password123')]);
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['unit']->business_unit_id,
            'role_id' => $ctx['role']->role_id,
        ]);

        $res = $this->postJson('/api/v1/auth/token', [
            'email' => 'user@example.com',
            'password' => 'password123',
        ]);

        $res->assertStatus(200);
        $data = $res->json();

        $this->assertTrue($data['success']);
        $this->assertNotEmpty($data['token']);
        $this->assertEquals($user->id, $data['user']['id']);
        $this->assertEquals($ctx['business']->business_id, $data['business']['business_id']);
        $this->assertEquals($ctx['unit']->business_unit_id, $data['business_unit']['business_unit_id']);
        $this->assertEquals('admin', $data['membership']['role']);
    }

    public function test_token_with_x_business_id_header_selects_specific_membership(): void
    {
        $ctx = $this->bootTenant();
        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $unit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $role2 = Role::factory()->create(['slug' => 'professional', 'role_name' => 'Profissional']);

        $user = User::factory()->create(['email' => 'user@example.com', 'password' => Hash::make('password123')]);

        // Membership 1 (mais antiga)
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['unit']->business_unit_id,
            'role_id' => $ctx['role']->role_id,
            'created_at' => now()->subDays(2),
        ]);

        // Membership 2 (mais recente, mas vamos selecionar a primeira via header)
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business2->business_id,
            'business_unit_id' => $unit2->business_unit_id,
            'role_id' => $role2->role_id,
            'created_at' => now()->subDay(),
        ]);

        $res = $this->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/auth/token', [
                'email' => 'user@example.com',
                'password' => 'password123',
            ]);

        $res->assertStatus(200);
        $data = $res->json();

        // Deve retornar a membership do business especificado no header
        $this->assertEquals($ctx['business']->business_id, $data['business']['business_id']);
        $this->assertEquals('admin', $data['membership']['role']);
    }

    public function test_token_without_x_business_id_uses_most_recent_membership(): void
    {
        $ctx = $this->bootTenant();
        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $unit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $role2 = Role::factory()->create(['slug' => 'professional', 'role_name' => 'Profissional']);

        $user = User::factory()->create(['email' => 'user@example.com', 'password' => Hash::make('password123')]);

        // Membership 1 (mais antiga)
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['unit']->business_unit_id,
            'role_id' => $ctx['role']->role_id,
            'created_at' => now()->subDays(2),
        ]);

        // Membership 2 (mais recente)
        $membership2 = Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business2->business_id,
            'business_unit_id' => $unit2->business_unit_id,
            'role_id' => $role2->role_id,
            'created_at' => now()->subDay(),
        ]);

        $res = $this->postJson('/api/v1/auth/token', [
            'email' => 'user@example.com',
            'password' => 'password123',
        ]);

        $res->assertStatus(200);
        $data = $res->json();

        // Deve retornar a membership mais recente
        $this->assertEquals($business2->business_id, $data['business']['business_id']);
        $this->assertEquals('professional', $data['membership']['role']);
    }

    public function test_token_returns_null_business_when_user_has_no_membership(): void
    {
        $user = User::factory()->create(['email' => 'user@example.com', 'password' => Hash::make('password123')]);
        // Não criar membership

        $res = $this->postJson('/api/v1/auth/token', [
            'email' => 'user@example.com',
            'password' => 'password123',
        ]);

        $res->assertStatus(200);
        $data = $res->json();

        $this->assertTrue($data['success']);
        $this->assertNotEmpty($data['token']);
        $this->assertNull($data['business']);
        $this->assertNull($data['business_unit']);
        $this->assertNull($data['membership']);
    }

    public function test_token_validates_email_format(): void
    {
        $res = $this->postJson('/api/v1/auth/token', [
            'email' => 'invalid-email',
            'password' => 'password123',
        ]);

        $res->assertStatus(422);
        $errors = $res->json('errors');
        $this->assertArrayHasKey('email', $errors);
    }

    public function test_token_validates_password_min_length(): void
    {
        $res = $this->postJson('/api/v1/auth/token', [
            'email' => 'user@example.com',
            'password' => '12345', // Menos de 6 caracteres
        ]);

        $res->assertStatus(422);
        $errors = $res->json('errors');
        $this->assertArrayHasKey('password', $errors);
    }

    public function test_token_validates_required_fields(): void
    {
        $res = $this->postJson('/api/v1/auth/token', []);

        $res->assertStatus(422);
        $errors = $res->json('errors');
        $this->assertArrayHasKey('email', $errors);
        $this->assertArrayHasKey('password', $errors);
    }

    public function test_token_returns_401_for_nonexistent_user(): void
    {
        $res = $this->postJson('/api/v1/auth/token', [
            'email' => 'nonexistent@example.com',
            'password' => 'password123',
        ]);

        $res->assertStatus(401);
        $this->assertEquals(__('api.invalid_credentials'), $res->json('message'));
    }

    public function test_token_returns_401_for_wrong_password(): void
    {
        $user = User::factory()->create(['email' => 'user@example.com', 'password' => Hash::make('correctpass')]);

        $res = $this->postJson('/api/v1/auth/token', [
            'email' => 'user@example.com',
            'password' => 'wrongpass',
        ]);

        $res->assertStatus(401);
        $this->assertEquals(__('api.invalid_credentials'), $res->json('message'));
    }

    public function test_token_returns_expires_at_timestamp(): void
    {
        $ctx = $this->bootTenant();
        $user = User::factory()->create(['email' => 'user@example.com', 'password' => Hash::make('password123')]);
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $ctx['business']->business_id,
            'role_id' => $ctx['role']->role_id,
        ]);

        $res = $this->postJson('/api/v1/auth/token', [
            'email' => 'user@example.com',
            'password' => 'password123',
        ]);

        $res->assertStatus(200);
        $data = $res->json();

        $this->assertIsInt($data['expiresAt']);
        $this->assertGreaterThan(time(), $data['expiresAt']);
        // Deve expirar em aproximadamente 8 horas
        $expectedExpiry = now()->addHours(8)->getTimestamp();
        $this->assertLessThanOrEqual($expectedExpiry + 60, $data['expiresAt']); // Tolerância de 1 minuto
    }

    public function test_logout_revokes_current_token(): void
    {
        $user = User::factory()->create();
        $token = $user->createToken('api')->plainTextToken;

        $this->assertEquals(1, $user->tokens()->count());

        $res = $this->withHeader('Authorization', 'Bearer '.$token)
            ->postJson('/api/v1/auth/logout');

        $res->assertStatus(200);
        $this->assertEquals(0, $user->fresh()->tokens()->count());
    }

    public function test_logout_requires_authentication(): void
    {
        $res = $this->postJson('/api/v1/auth/logout');

        // Logout requer autenticação (middleware auth:sanctum)
        $res->assertStatus(401);
    }

    public function test_logout_does_not_affect_other_tokens(): void
    {
        $user = User::factory()->create();
        $token1 = $user->createToken('api-1')->plainTextToken;
        $token2 = $user->createToken('api-2')->plainTextToken;

        $this->assertEquals(2, $user->tokens()->count());

        // Logout com token1
        $res = $this->withHeader('Authorization', 'Bearer '.$token1)
            ->postJson('/api/v1/auth/logout');

        $res->assertStatus(200);
        $this->assertEquals(1, $user->fresh()->tokens()->count());
        // token2 ainda deve existir
        $this->assertTrue($user->fresh()->tokens()->where('name', 'api-2')->exists());
    }

    public function test_session_returns_401_when_unauthenticated(): void
    {
        $res = $this->getJson('/api/v1/auth/session');

        $res->assertStatus(401);
    }

    public function test_session_returns_context_with_x_business_id_header(): void
    {
        $ctx = $this->bootTenant();
        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $unit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $role2 = Role::factory()->create(['slug' => 'professional', 'role_name' => 'Profissional']);

        $user = User::factory()->create();
        $token = $user->createToken('api')->plainTextToken;

        // Membership 1
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['unit']->business_unit_id,
            'role_id' => $ctx['role']->role_id,
        ]);

        // Membership 2 (mais recente)
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business2->business_id,
            'business_unit_id' => $unit2->business_unit_id,
            'role_id' => $role2->role_id,
        ]);

        // Solicitar session com X-Business-Id do primeiro business
        $res = $this->withHeader('Authorization', 'Bearer '.$token)
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/auth/session');

        $res->assertStatus(200);
        $data = $res->json('data');

        $this->assertEquals($ctx['business']->business_id, $data['business']['business_id']);
        $this->assertEquals('admin', $data['membership']['role']);
    }

    public function test_session_returns_most_recent_membership_without_header(): void
    {
        $ctx = $this->bootTenant();
        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $unit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $role2 = Role::factory()->create(['slug' => 'professional', 'role_name' => 'Profissional']);

        $user = User::factory()->create();
        $token = $user->createToken('api')->plainTextToken;

        // Membership 1 (mais antiga)
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['unit']->business_unit_id,
            'role_id' => $ctx['role']->role_id,
            'created_at' => now()->subDays(2),
        ]);

        // Membership 2 (mais recente)
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business2->business_id,
            'business_unit_id' => $unit2->business_unit_id,
            'role_id' => $role2->role_id,
            'created_at' => now()->subDay(),
        ]);

        $res = $this->withHeader('Authorization', 'Bearer '.$token)
            ->getJson('/api/v1/auth/session');

        $res->assertStatus(200);
        $data = $res->json('data');

        // Deve retornar a membership mais recente
        $this->assertEquals($business2->business_id, $data['business']['business_id']);
        $this->assertEquals('professional', $data['membership']['role']);
    }

    public function test_session_returns_null_when_user_has_no_membership(): void
    {
        $user = User::factory()->create();
        $token = $user->createToken('api')->plainTextToken;
        // Não criar membership

        $res = $this->withHeader('Authorization', 'Bearer '.$token)
            ->getJson('/api/v1/auth/session');

        $res->assertStatus(200);
        $data = $res->json('data');

        $this->assertNotNull($data['user']);
        $this->assertNull($data['business']);
        $this->assertNull($data['business_unit']);
        $this->assertNull($data['membership']);
    }

    public function test_session_includes_all_membership_relationships(): void
    {
        $ctx = $this->bootTenant();
        $user = User::factory()->create();
        $token = $user->createToken('api')->plainTextToken;

        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['unit']->business_unit_id,
            'role_id' => $ctx['role']->role_id,
        ]);

        $res = $this->withHeader('Authorization', 'Bearer '.$token)
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/auth/session');

        $res->assertStatus(200);
        $data = $res->json('data');

        $this->assertNotNull($data['business']);
        $this->assertNotNull($data['business_unit']);
        $this->assertNotNull($data['membership']);
        $this->assertEquals($ctx['business']->business_id, $data['business']['business_id']);
        $this->assertEquals($ctx['unit']->business_unit_id, $data['business_unit']['business_unit_id']);
        $this->assertEquals('admin', $data['membership']['role']);
    }
}
