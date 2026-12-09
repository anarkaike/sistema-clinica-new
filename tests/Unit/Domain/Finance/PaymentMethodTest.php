<?php

namespace Tests\Unit\Domain\Finance;

use App\Domain\Finance\ValueObjects\PaymentMethod;
use InvalidArgumentException;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

class PaymentMethodTest extends TestCase
{
    public function test_creates_valid_payment_method(): void
    {
        $method = new PaymentMethod('credit_card', ['brand' => 'visa']);

        $this->assertSame('credit_card', $method->method);
        $this->assertSame(['brand' => 'visa'], $method->metadata);
    }

    public function test_from_factory_creates_instance(): void
    {
        $method = PaymentMethod::from('pix', ['key' => 'email@example.com']);

        $this->assertSame('pix', $method->method);
        $this->assertSame(['key' => 'email@example.com'], $method->metadata);
    }

    public function test_throws_on_unsupported_method(): void
    {
        $this->expectException(InvalidArgumentException::class);
        new PaymentMethod('bitcoin');
    }

    public function test_to_array_returns_expected_structure(): void
    {
        $method = new PaymentMethod('cash');

        $array = $method->toArray();

        $this->assertSame('cash', $array['method']);
        $this->assertSame([], $array['metadata']);
    }

    #[DataProvider('supportedMethodsProvider')]
    public function test_accepts_all_supported_methods(string $methodName): void
    {
        $method = new PaymentMethod($methodName);

        $this->assertSame($methodName, $method->method);
    }

    public static function supportedMethodsProvider(): array
    {
        return [
            ['credit_card'],
            ['debit_card'],
            ['pix'],
            ['cash'],
            ['bank_slip'],
            ['transfer'],
        ];
    }
}
