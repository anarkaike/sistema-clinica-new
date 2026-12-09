<?php

namespace Tests\Unit\Rules;

use App\Rules\CpfRule;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;

class CpfRuleTest extends TestCase
{
    private CpfRule $rule;

    protected function setUp(): void
    {
        parent::setUp();
        $this->rule = new CpfRule;
    }

    #[Test]
    public function passes_with_valid_cpf_no_mask(): void
    {
        // CPF válido: 123.456.789-09
        $this->assertTrue($this->rule->passes('cpf', '12345678909'));
    }

    #[Test]
    public function passes_with_valid_cpf_with_mask(): void
    {
        // Mesmo CPF com máscara
        $this->assertTrue($this->rule->passes('cpf', '123.456.789-09'));
    }

    #[Test]
    public function fails_with_invalid_cpf(): void
    {
        // Dígito verificador errado
        $this->assertFalse($this->rule->passes('cpf', '12345678901'));
    }

    #[Test]
    public function fails_with_all_same_digits(): void
    {
        // CPF onde todos dígitos são iguais é inválido
        $this->assertFalse($this->rule->passes('cpf', '11111111111'));
        $this->assertFalse($this->rule->passes('cpf', '00000000000'));
    }

    #[Test]
    public function fails_with_wrong_length(): void
    {
        // CPF com número de dígitos incorreto
        $this->assertFalse($this->rule->passes('cpf', '1234567890'));
        $this->assertFalse($this->rule->passes('cpf', '123456789012'));
    }

    #[Test]
    public function passes_with_empty_value(): void
    {
        // Vazio é válido (use 'required' para obrigatório)
        $this->assertTrue($this->rule->passes('cpf', ''));
        $this->assertTrue($this->rule->passes('cpf', null));
    }

    #[Test]
    public function message_returns_string(): void
    {
        $this->assertIsString($this->rule->message());
        $this->assertNotEmpty($this->rule->message());
    }
}
