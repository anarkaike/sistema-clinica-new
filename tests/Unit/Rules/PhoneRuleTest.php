<?php

namespace Tests\Unit\Rules;

use App\Rules\PhoneRule;
use PHPUnit\Framework\TestCase;

class PhoneRuleTest extends TestCase
{
    private PhoneRule $rule;

    protected function setUp(): void
    {
        parent::setUp();
        $this->rule = new PhoneRule();
    }

    /** @test */
    public function passes_with_valid_phone_10_digits(): void
    {
        // Telefone fixo válido: (11) 3456-7890
        $this->assertTrue($this->rule->passes('phone', '1134567890'));
    }

    /** @test */
    public function passes_with_valid_phone_11_digits(): void
    {
        // Celular válido: (11) 98765-4321
        $this->assertTrue($this->rule->passes('phone', '11987654321'));
    }

    /** @test */
    public function passes_with_phone_formatted_with_parentheses(): void
    {
        // Com formatação: (11) 98765-4321
        $this->assertTrue($this->rule->passes('phone', '(11) 98765-4321'));
    }

    /** @test */
    public function passes_with_phone_formatted_with_spaces(): void
    {
        // Com espaços: 11 98765-4321
        $this->assertTrue($this->rule->passes('phone', '11 98765-4321'));
    }

    /** @test */
    public function passes_with_phone_with_country_code(): void
    {
        // Com código do país: +55 11 98765-4321
        $this->assertTrue($this->rule->passes('phone', '+55 11 98765-4321'));
    }

    /** @test */
    public function passes_with_phone_with_country_code_no_spaces(): void
    {
        // Com código do país sem espaços: +5511987654321
        $this->assertTrue($this->rule->passes('phone', '+5511987654321'));
    }

    /** @test */
    public function fails_with_invalid_ddd(): void
    {
        // DDD inválido (01 não existe)
        $this->assertFalse($this->rule->passes('phone', '0198765432'));
    }

    /** @test */
    public function fails_with_too_few_digits(): void
    {
        // Apenas 9 dígitos
        $this->assertFalse($this->rule->passes('phone', '119876543'));
    }

    /** @test */
    public function fails_with_too_many_digits(): void
    {
        // Mais de 11 dígitos
        $this->assertFalse($this->rule->passes('phone', '119876543210'));
    }

    /** @test */
    public function fails_with_all_same_digits(): void
    {
        // Todos dígitos iguais
        $this->assertFalse($this->rule->passes('phone', '11111111111'));
        $this->assertFalse($this->rule->passes('phone', '9999999999'));
    }

    /** @test */
    public function fails_with_celular_missing_digit_9_after_ddd(): void
    {
        // Celular (11 dígitos) mas sem 9 após DDD
        $this->assertFalse($this->rule->passes('phone', '11187654321'));
    }

    /** @test */
    public function passes_with_empty_value(): void
    {
        // Vazio é válido (use 'required' para obrigatório)
        $this->assertTrue($this->rule->passes('phone', ''));
        $this->assertTrue($this->rule->passes('phone', null));
    }

    /** @test */
    public function message_returns_string(): void
    {
        $this->assertIsString($this->rule->message());
        $this->assertNotEmpty($this->rule->message());
    }
}
