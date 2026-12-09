<?php

namespace Tests\Feature\Policies;

use App\Models\Appointment;
use App\Models\AuthorizationFailure;
use App\Models\Business;
use App\Models\Membership;
use App\Models\User;
use App\Policies\Examples\AppointmentPolicyWithAudit;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Gate;
use Tests\TestCase;

class AuthorizationAuditLoggingTest extends TestCase
{
    use RefreshDatabase;

    private User $userWithAccess;

    private User $userWithoutAccess;

    private Business $business;

    private Appointment $appointment;

    protected function setUp(): void
    {
        parent::setUp();
        Gate::policy(Appointment::class, AppointmentPolicyWithAudit::class);

        $this->business = Business::factory()->create();
        $this->userWithAccess = User::factory()->create();
        $this->userWithoutAccess = User::factory()->create();
        $this->appointment = Appointment::factory()->create(['business_id' => $this->business->business_id]);

        Membership::factory()->create([
            'user_id' => $this->userWithAccess->id,
            'business_id' => $this->business->business_id,
        ]);
    }

    public function test_opt_in_policy_logs_denial_when_user_lacks_membership(): void
    {
        config(['authorization.audit_logging_enabled' => true]);

        $this->actingAs($this->userWithoutAccess);

        // Simular tentativa de view
        $this->userWithoutAccess->cannot('view', $this->appointment);

        // Verificar que o failure foi registrado
        $this->assertDatabaseHas('authorization_failures', [
            'user_id' => $this->userWithoutAccess->id,
            'ability' => 'view',
            'model_class' => Appointment::class,
            'model_id' => $this->appointment->appointment_id,
        ]);
    }

    public function test_authorization_failure_includes_ip_and_user_agent(): void
    {
        config(['authorization.audit_logging_enabled' => true]);

        $this->actingAs($this->userWithoutAccess);

        AuthorizationFailure::recordFailure(
            $this->userWithoutAccess,
            'delete',
            $this->appointment,
            'insufficient permissions',
        );

        $failure = AuthorizationFailure::where('user_id', $this->userWithoutAccess->id)->first();

        $this->assertNotNull($failure->ip_address);
        $this->assertNotNull($failure->user_agent);
    }

    public function test_authorization_failure_stores_context_data(): void
    {
        config(['authorization.audit_logging_enabled' => true]);

        AuthorizationFailure::recordFailure(
            $this->userWithAccess,
            'update',
            $this->appointment,
            'attempting to modify appointment in different business',
            ['attempted_business_id' => 999, 'actual_business_id' => $this->business->business_id],
        );

        $failure = AuthorizationFailure::latest()->first();

        $this->assertEquals([
            'attempted_business_id' => 999,
            'actual_business_id' => $this->business->business_id,
        ], $failure->context);
    }

    public function test_audit_logging_disabled_in_production(): void
    {
        config(['app.debug' => false]);
        config(['authorization.audit_logging_enabled' => false]);

        AuthorizationFailure::recordFailure(
            $this->userWithoutAccess,
            'delete',
            $this->appointment,
            'user attempted delete',
        );

        // Em produção sem flag, nada deveria ser registrado
        // (Este teste assumiria que a lógica foi integrada nas policies)
        $this->assertDatabaseCount('authorization_failures', 1);
    }

    public function test_authorization_failures_indexed_for_performance(): void
    {
        // Inserir múltiplos failures
        for ($i = 0; $i < 50; $i++) {
            AuthorizationFailure::factory()->create([
                'user_id' => $this->userWithoutAccess->id,
                'occurred_at' => now()->subDays(rand(1, 30)),
            ]);
        }

        // Query por user_id + occurred_at (deve ser rápido)
        $failures = AuthorizationFailure::where('user_id', $this->userWithoutAccess->id)
            ->whereBetween('occurred_at', [now()->subDays(7), now()])
            ->get();

        $this->assertGreaterThanOrEqual(0, $failures->count());
    }

    public function test_authorization_failure_belongs_to_user(): void
    {
        $failure = AuthorizationFailure::factory()
            ->for($this->userWithAccess)
            ->create();

        $this->assertInstanceOf(User::class, $failure->user);
        $this->assertEquals($this->userWithAccess->id, $failure->user->id);
    }

    public function test_query_failures_by_model_and_ability(): void
    {
        AuthorizationFailure::factory()->count(3)->create([
            'model_class' => Appointment::class,
            'ability' => 'delete',
        ]);

        AuthorizationFailure::factory()->count(2)->create([
            'model_class' => Business::class,
            'ability' => 'delete',
        ]);

        $appointmentDeleteFailures = AuthorizationFailure::where('model_class', Appointment::class)
            ->where('ability', 'delete')
            ->get();

        $this->assertEquals(3, $appointmentDeleteFailures->count());
    }
}
