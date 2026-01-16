<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\Sale;
use App\Models\Appointment;
use Illuminate\Foundation\Testing\RefreshDatabase;
use OwenIt\Auditing\Models\Audit;
use Tests\TestCase;

/**
 * Testes de Auditoria de Modelos
 * 
 * Testa a funcionalidade de auditoria automática usando owen-it/laravel-auditing
 */
class AuditTest extends TestCase
{
    use RefreshDatabase;

    protected User $user;

    protected function setUp(): void
    {
        parent::setUp();
        
        // Habilitar auditoria para testes
        config(['audit.enabled' => true]);
        
        // Criar usuário de teste
        $this->user = User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);
    }

    /** @test */
    public function user_model_has_auditable_trait()
    {
        $this->assertTrue(
            in_array(\OwenIt\Auditing\Auditable::class, class_uses_recursive(User::class)),
            'User model should use Auditable trait'
        );
    }

    /** @test */
    public function sale_model_has_auditable_trait()
    {
        $this->assertTrue(
            in_array(\OwenIt\Auditing\Auditable::class, class_uses_recursive(Sale::class)),
            'Sale model should use Auditable trait'
        );
    }

    /** @test */
    public function appointment_model_has_auditable_trait()
    {
        $this->assertTrue(
            in_array(\OwenIt\Auditing\Auditable::class, class_uses_recursive(Appointment::class)),
            'Appointment model should use Auditable trait'
        );
    }

    /** @test */
    public function user_model_has_correct_audit_configuration()
    {
        $user = new User();
        
        // Verificar atributos incluídos
        $this->assertIsArray($user->getAuditInclude());
        $this->assertContains('name', $user->getAuditInclude());
        $this->assertContains('email', $user->getAuditInclude());
        $this->assertContains('cpf', $user->getAuditInclude());
        $this->assertContains('phone', $user->getAuditInclude());
        $this->assertContains('is_active', $user->getAuditInclude());
    }

    /** @test */
    public function user_model_excludes_sensitive_fields()
    {
        $user = new User();
        
        $this->assertIsArray($user->getAuditExclude());
        $this->assertContains('password', $user->getAuditExclude());
        $this->assertContains('remember_token', $user->getAuditExclude());
    }

    /** @test */
    public function sale_model_has_correct_audit_configuration()
    {
        $sale = new Sale();
        
        $this->assertIsArray($sale->getAuditInclude());
        $this->assertContains('total_amount', $sale->getAuditInclude());
        $this->assertContains('discount_amount', $sale->getAuditInclude());
        $this->assertContains('final_amount', $sale->getAuditInclude());
        $this->assertContains('status_lookup_id', $sale->getAuditInclude());
    }

    /** @test */
    public function appointment_model_has_correct_audit_configuration()
    {
        $appointment = new Appointment();
        
        $this->assertIsArray($appointment->getAuditInclude());
        $this->assertContains('user_id', $appointment->getAuditInclude());
        $this->assertContains('status_lookup_id', $appointment->getAuditInclude());
        $this->assertContains('start_time', $appointment->getAuditInclude());
        $this->assertContains('end_time', $appointment->getAuditInclude());
    }

    /** @test */
    public function audit_table_exists()
    {
        $this->assertTrue(
            \Schema::hasTable('audits'),
            'Audits table should exist'
        );
    }

    /** @test */
    public function audit_table_has_correct_columns()
    {
        $this->assertTrue(\Schema::hasColumn('audits', 'id'));
        $this->assertTrue(\Schema::hasColumn('audits', 'user_type'));
        $this->assertTrue(\Schema::hasColumn('audits', 'user_id'));
        $this->assertTrue(\Schema::hasColumn('audits', 'event'));
        $this->assertTrue(\Schema::hasColumn('audits', 'auditable_type'));
        $this->assertTrue(\Schema::hasColumn('audits', 'auditable_id'));
        $this->assertTrue(\Schema::hasColumn('audits', 'old_values'));
        $this->assertTrue(\Schema::hasColumn('audits', 'new_values'));
        $this->assertTrue(\Schema::hasColumn('audits', 'url'));
        $this->assertTrue(\Schema::hasColumn('audits', 'ip_address'));
        $this->assertTrue(\Schema::hasColumn('audits', 'user_agent'));
    }

    /** @test */
    public function user_can_access_audits_relationship()
    {
        $this->assertInstanceOf(
            \Illuminate\Database\Eloquent\Relations\MorphMany::class,
            $this->user->audits()
        );
    }
}
