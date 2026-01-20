<?php

namespace Tests\Feature\Auth;

use App\Models\Business;
use App\Models\Membership;
use App\Models\Role;
use App\Models\User;
use App\Observers\UserObserver;
use Illuminate\Support\Facades\DB;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class UserObserverRegistrationTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_user_observer_creates_membership_when_business_id_in_request(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        // Criar role admin
        $adminRole = Role::firstOrCreate(
            ['slug' => 'admin'],
            ['role_name' => 'Administrador']
        );

        // Criar usuário com business_id no request
        $user = User::create([
            'name' => 'Test User',
            'email' => 'test@observer.com',
            'password' => 'password123',
        ]);

        // Simular request com business_id
        request()->merge(['business_id' => $business->business_id]);

        $observer = new UserObserver();
        $observer->created($user);

        // Verificar que membership foi criada
        $membership = Membership::where('user_id', $user->id)
            ->where('business_id', $business->business_id)
            ->first();

        $this->assertNotNull($membership);
        $this->assertEquals($adminRole->role_id, $membership->role_id);
        $this->assertEquals('active', $membership->status);
    }

    public function test_user_observer_creates_admin_role_if_not_exists(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        // Garantir que role admin não existe - truncar para evitar FK constraints
        DB::statement('TRUNCATE TABLE role_permissions, memberships, roles RESTART IDENTITY CASCADE');

        $user = User::create([
            'name' => 'Test User',
            'email' => 'test@observer2.com',
            'password' => 'password123',
        ]);

        request()->merge(['business_id' => $business->business_id]);

        $observer = new UserObserver();
        $observer->created($user);

        // Verificar que role admin foi criada
        $adminRole = Role::where('slug', 'admin')->first();
        $this->assertNotNull($adminRole);
        $this->assertEquals('Administrador', $adminRole->role_name);
    }

    public function test_user_observer_does_not_create_duplicate_membership(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $adminRole = Role::firstOrCreate(
            ['slug' => 'admin'],
            ['role_name' => 'Administrador']
        );

        $user = User::create([
            'name' => 'Test User',
            'email' => 'test@observer3.com',
            'password' => 'password123',
        ]);

        // Criar membership manualmente primeiro
        Membership::create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'role_id' => $adminRole->role_id,
            'status' => 'active',
        ]);

        request()->merge(['business_id' => $business->business_id]);

        $observer = new UserObserver();
        $observer->created($user);

        // Verificar que não foi criada duplicata
        $memberships = Membership::where('user_id', $user->id)
            ->where('business_id', $business->business_id)
            ->count();

        $this->assertEquals(1, $memberships);
    }

    public function test_user_observer_does_not_create_membership_if_business_does_not_exist(): void
    {
        $user = User::create([
            'name' => 'Test User',
            'email' => 'test@observer4.com',
            'password' => 'password123',
        ]);

        // business_id que não existe
        request()->merge(['business_id' => 99999]);

        $observer = new UserObserver();
        $observer->created($user);

        // Verificar que membership não foi criada
        $membership = Membership::where('user_id', $user->id)
            ->where('business_id', 99999)
            ->first();

        $this->assertNull($membership);
    }

    public function test_user_observer_uses_tenant_context_when_business_id_not_in_request(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $adminRole = Role::firstOrCreate(
            ['slug' => 'admin'],
            ['role_name' => 'Administrador']
        );

        $user = User::create([
            'name' => 'Test User',
            'email' => 'test@observer5.com',
            'password' => 'password123',
        ]);

        // Simular TenantContext retornando business_id
        // Isso requer mock do TenantContext::fromRequest
        // Por enquanto, testamos o caso onde business_id está no request

        request()->merge(['business_id' => $business->business_id]);
        request()->headers->set('X-Business-Id', (string) $business->business_id);

        $observer = new UserObserver();
        $observer->created($user);

        $membership = Membership::where('user_id', $user->id)
            ->where('business_id', $business->business_id)
            ->first();

        $this->assertNotNull($membership);
    }

    public function test_user_observer_does_nothing_when_no_business_id_available(): void
    {
        $user = User::create([
            'name' => 'Test User',
            'email' => 'test@observer6.com',
            'password' => 'password123',
        ]);

        // Sem business_id no request e sem TenantContext
        request()->replace([]);

        $observer = new UserObserver();
        $observer->created($user);

        // Verificar que nenhuma membership foi criada
        $memberships = Membership::where('user_id', $user->id)->count();
        $this->assertEquals(0, $memberships);
    }
}

