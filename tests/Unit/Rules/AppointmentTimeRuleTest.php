<?php

namespace Tests\Unit\Rules;

use App\Rules\AppointmentTimeRule;
use PHPUnit\Framework\TestCase;

class AppointmentTimeRuleTest extends TestCase
{
    /** @test */
    public function passes_with_valid_time_on_schedule(): void
    {
        $rule = new AppointmentTimeRule('08:00', '18:00', 15);
        $this->assertTrue($rule->passes('time', '10:00'));
        $this->assertTrue($rule->passes('time', '14:30'));
        $this->assertTrue($rule->passes('time', '18:00'));
    }

    /** @test */
    public function passes_with_start_time(): void
    {
        $rule = new AppointmentTimeRule('08:00', '18:00', 15);
        $this->assertTrue($rule->passes('time', '08:00'));
    }

    /** @test */
    public function fails_before_start_time(): void
    {
        $rule = new AppointmentTimeRule('08:00', '18:00', 15);
        $this->assertFalse($rule->passes('time', '07:45'));
        $this->assertFalse($rule->passes('time', '07:59'));
    }

    /** @test */
    public function fails_after_end_time(): void
    {
        $rule = new AppointmentTimeRule('08:00', '18:00', 15);
        $this->assertFalse($rule->passes('time', '18:15'));
        $this->assertFalse($rule->passes('time', '19:00'));
    }

    /** @test */
    public function fails_with_invalid_granularity(): void
    {
        $rule = new AppointmentTimeRule('08:00', '18:00', 15);
        // 10:07 não é múltiplo de 15
        $this->assertFalse($rule->passes('time', '10:07'));
        // 14:29 não é múltiplo de 15
        $this->assertFalse($rule->passes('time', '14:29'));
    }

    /** @test */
    public function passes_with_30_minute_granularity(): void
    {
        $rule = new AppointmentTimeRule('08:00', '18:00', 30);
        $this->assertTrue($rule->passes('time', '10:00'));
        $this->assertTrue($rule->passes('time', '10:30'));
        $this->assertFalse($rule->passes('time', '10:15'));
    }

    /** @test */
    public function fails_with_invalid_format(): void
    {
        $rule = new AppointmentTimeRule('08:00', '18:00', 15);
        $this->assertFalse($rule->passes('time', '10:00:00'));
        $this->assertFalse($rule->passes('time', '10h00'));
        $this->assertFalse($rule->passes('time', '1000'));
    }

    /** @test */
    public function passes_with_empty_value(): void
    {
        $rule = new AppointmentTimeRule('08:00', '18:00', 15);
        $this->assertTrue($rule->passes('time', ''));
        $this->assertTrue($rule->passes('time', null));
    }

    /** @test */
    public function message_contains_schedule_info(): void
    {
        $rule = new AppointmentTimeRule('08:00', '18:00', 15);
        $message = $rule->message();
        $this->assertStringContainsString('08:00', $message);
        $this->assertStringContainsString('18:00', $message);
        $this->assertStringContainsString('15', $message);
    }
}
