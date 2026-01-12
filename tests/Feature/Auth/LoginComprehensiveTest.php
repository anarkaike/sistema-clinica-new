<?php

namespace Tests\Feature\Auth;

use App\Models\Business;
use App\Models\Membership;
use App\Models\Role;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class LoginComprehensiveTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_login_with_valid_credentials_returns_token_and_user_data(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $role = Role::firstOrCreate(
            ['slug' => 'admin'],
            ['role_name' => 'Administrador']
        );

        $user = User::factory()->create([
            'email' => 'test@login.com',
            'password' => Hash::make('password123'),
        ]);

        Membership::create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'role_id' => $role->role_id,
            'status' => 'active',
        ]);

        $response = $this->postJson('/api/v1/auth/token', [
            'email' => 'test@login.com',
            'password' => 'password123',
        ]);

        $response->assertStatus(200)
            ->assertJsonStructure([
                'success',
                'message',
                'token',
                'user' => ['id', 'name', 'email', 'business_id', 'business_unit_id', 'role'],
                'business',
                'business_unit',
                'membership',
                'expiresAt',
            ]);

        $this->assertNotEmpty($response->json('token'));
        $this->assertEquals($user->email, $response->json('user.email'));
    }

    public function test_login_with_invalid_email_returns_unauthorized(): void
    {
        $response = $this->postJson('/api/v1/auth/token', [
            'email' => 'nonexistent@test.com',
            'password' => 'password123',
        ]);

        $response->assertStatus(401)
            ->assertJson(['success' => false]);
    }

    public function test_login_with_invalid_password_returns_unauthorized(): void
    {
        $user = User::factory()->create([
            'email' => 'test@login.com',
            'password' => Hash::make('correctpassword'),
        ]);

        $response = $this->postJson('/api/v1/auth/token', [
            'email' => 'test@login.com',
            'password' => 'wrongpassword',
        ]);

        $response->assertStatus(401)
            ->assertJson(['success' => false]);
    }

    public function test_login_requires_email_field(): void
    {
        $response = $this->postJson('/api/v1/auth/token', [
            'password' => 'password123',
        ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['email']);
    }

    public function test_login_requires_password_field(): void
    {
        $response = $this->postJson('/api/v1/auth/token', [
            'email' => 'test@login.com',
        ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['password']);
    }

    public function test_login_requires_valid_email_format(): void
    {
        $response = $this->postJson('/api/v1/auth/token', [
            'email' => 'invalid-email',
            'password' => 'password123',
        ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['email']);
    }

    public function test_login_requires_minimum_password_length(): void
    {
        $response = $this->postJson('/api/v1/auth/token', [
            'email' => 'test@login.com',
            'password' => 'short',
        ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['password']);
    }

    public function test_login_with_business_id_header_returns_specific_business(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business1 = Business::factory()->create([
            'name' => 'Business 1',
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);
        $business2 = Business::factory()->create([
            'name' => 'Business 2',
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $role = Role::firstOrCreate(
            ['slug' => 'admin'],
            ['role_name' => 'Administrador']
        );

        $user = User::factory()->create([
            'email' => 'multibusiness@test.com',
            'password' => Hash::make('password123'),
        ]);

        Membership::create([
            'user_id' => $user->id,
            'business_id' => $business1->business_id,
            'role_id' => $role->role_id,
            'status' => 'active',
        ]);

        Membership::create([
            'user_id' => $user->id,
            'business_id' => $business2->business_id,
            'role_id' => $role->role_id,
            'status' => 'active',
        ]);

        $response = $this->postJson('/api/v1/auth/token', [
            'email' => 'multibusiness@test.com',
            'password' => 'password123',
        ], [
            'X-Business-Id' => (string) $business2->business_id,
        ]);

        $response->assertStatus(200);
        $this->assertEquals($business2->business_id, $response->json('business.business_id'));
    }

    public function test_login_creates_sanctum_token(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $role = Role::firstOrCreate(
            ['slug' => 'admin'],
            ['role_name' => 'Administrador']
        );

        $user = User::factory()->create([
            'email' => 'token@test.com',
            'password' => Hash::make('password123'),
        ]);

        Membership::create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'role_id' => $role->role_id,
            'status' => 'active',
        ]);

        $response = $this->postJson('/api/v1/auth/token', [
            'email' => 'token@test.com',
            'password' => 'password123',
        ]);

        $response->assertStatus(200);
        $token = $response->json('token');
        $this->assertNotEmpty($token);

        // Verificar que token foi criado no banco
        $this->assertDatabaseHas('personal_access_tokens', [
            'tokenable_id' => $user->id,
            'tokenable_type' => User::class,
            'name' => 'api',
        ]);
    }

    public function test_login_token_expires_at_is_8_hours(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $role = Role::firstOrCreate(
            ['slug' => 'admin'],
            ['role_name' => 'Administrador']
        );

        $user = User::factory()->create([
            'email' => 'expires@test.com',
            'password' => Hash::make('password123'),
        ]);

        Membership::create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'role_id' => $role->role_id,
            'status' => 'active',
        ]);

        $response = $this->postJson('/api/v1/auth/token', [
            'email' => 'expires@test.com',
            'password' => 'password123',
        ]);

        $response->assertStatus(200);
        $expiresAt = $response->json('expiresAt');
        $expected = now()->addHours(8)->getTimestamp();

        // Deve estar dentro de 1 minuto de diferença
        $diff = abs($expiresAt - $expected);
        $this->assertLessThan(60, $diff);
    }

    public function test_login_returns_user_with_membership_data(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'name' => 'Test Business',
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $businessUnit = \App\Models\BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Test Unit',
        ]);

        $role = Role::firstOrCreate(
            ['slug' => 'admin'],
            ['role_name' => 'Administrador']
        );

        $user = User::factory()->create([
            'email' => 'membership@test.com',
            'password' => Hash::make('password123'),
        ]);

        $membership = Membership::create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'role_id' => $role->role_id,
            'status' => 'active',
        ]);

        $response = $this->postJson('/api/v1/auth/token', [
            'email' => 'membership@test.com',
            'password' => 'password123',
        ]);

        $response->assertStatus(200);
        $this->assertNotNull($response->json('business'));
        $this->assertNotNull($response->json('business_unit'));
        $this->assertNotNull($response->json('membership'));
        $this->assertEquals($business->business_id, $response->json('business.business_id'));
        $this->assertEquals($businessUnit->business_unit_id, $response->json('business_unit.business_unit_id'));
        $this->assertEquals($membership->membership_id, $response->json('membership.membership_id'));
    }

    public function test_login_with_user_without_membership_returns_user_data_only(): void
    {
        $user = User::factory()->create([
            'email' => 'nomembership@test.com',
            'password' => Hash::make('password123'),
        ]);

        $response = $this->postJson('/api/v1/auth/token', [
            'email' => 'nomembership@test.com',
            'password' => 'password123',
        ]);

        $response->assertStatus(200);
        $this->assertNull($response->json('business'));
        $this->assertNull($response->json('business_unit'));
        $this->assertNull($response->json('membership'));
        $this->assertEquals($user->email, $response->json('user.email'));
    }

    public function test_login_web_route_creates_session_and_redirects(): void
    {
        $user = User::factory()->create([
            'email' => 'web@login.com',
            'password' => Hash::make('password123'),
        ]);

        $response = $this->post('/login', [
            'email' => 'web@login.com',
            'password' => 'password123',
        ]);

        $response->assertRedirect('/dashboard');
        $this->assertNotNull(session('token'));
        $this->assertNotNull(session('user'));
        $this->assertEquals('web@login.com', session('user.email'));
    }

    public function test_login_web_route_with_slug_sets_business_in_session(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'slug' => 'test-business',
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $role = Role::firstOrCreate(
            ['slug' => 'admin'],
            ['role_name' => 'Administrador']
        );

        $user = User::factory()->create([
            'email' => 'slug@login.com',
            'password' => Hash::make('password123'),
        ]);

        Membership::create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'role_id' => $role->role_id,
            'status' => 'active',
        ]);

        $response = $this->post('/login', [
            'email' => 'slug@login.com',
            'password' => 'password123',
            'slug' => 'test-business',
        ]);

        $response->assertRedirect('/dashboard');
        $this->assertEquals($business->business_id, session('user.business_id'));
    }

    public function test_login_web_route_with_invalid_credentials_returns_validation_error(): void
    {
        $response = $this->post('/login', [
            'email' => 'invalid@test.com',
            'password' => 'wrongpassword',
        ]);

        // Para credenciais inválidas, o Laravel redireciona de volta
        $response->assertRedirect('/');
    }

    public function test_login_web_route_requires_email_format(): void
    {
        $response = $this->post('/login', [
            'email' => 'not-an-email',
            'password' => 'password123',
        ]);

        $response->assertSessionHasErrors(['email']);
    }
}
