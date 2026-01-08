<?php

namespace Tests\Unit\Domain\Finance;

use App\Domain\Finance\ValueObjects\Money;
use InvalidArgumentException;
use PHPUnit\Framework\TestCase;

class MoneyTest extends TestCase
{
    public function test_creates_from_cents(): void
    {
        $money = new Money(10050, 'BRL');

        $this->assertSame(10050, $money->amountInCents);
        $this->assertSame('BRL', $money->currency);
        $this->assertSame(100.50, $money->toFloat());
    }

    public function test_creates_from_string(): void
    {
        $money = Money::fromString('250.75', 'USD');

        $this->assertSame(25075, $money->amountInCents);
        $this->assertSame('USD', $money->currency);
    }

    public function test_zero_creates_zero_amount(): void
    {
        $money = Money::zero('EUR');

        $this->assertSame(0, $money->amountInCents);
        $this->assertSame('EUR', $money->currency);
    }

    public function test_add_sums_amounts(): void
    {
        $a = new Money(1000, 'BRL');
        $b = new Money(500, 'BRL');

        $result = $a->add($b);

        $this->assertSame(1500, $result->amountInCents);
    }

    public function test_add_throws_on_currency_mismatch(): void
    {
        $a = new Money(1000, 'BRL');
        $b = new Money(500, 'USD');

        $this->expectException(InvalidArgumentException::class);
        $a->add($b);
    }

    public function test_subtract_subtracts_amounts(): void
    {
        $a = new Money(1000, 'BRL');
        $b = new Money(300, 'BRL');

        $result = $a->subtract($b);

        $this->assertSame(700, $result->amountInCents);
    }

    public function test_multiply_multiplies_amount(): void
    {
        $money = new Money(500, 'BRL');

        $result = $money->multiply(3);

        $this->assertSame(1500, $result->amountInCents);
    }

    public function test_multiply_throws_on_negative(): void
    {
        $money = new Money(500, 'BRL');

        $this->expectException(InvalidArgumentException::class);
        $money->multiply(-1);
    }

    public function test_equals_returns_true_for_same_values(): void
    {
        $a = new Money(1000, 'BRL');
        $b = new Money(1000, 'BRL');

        $this->assertTrue($a->equals($b));
    }

    public function test_equals_returns_false_for_different_amounts(): void
    {
        $a = new Money(1000, 'BRL');
        $b = new Money(999, 'BRL');

        $this->assertFalse($a->equals($b));
    }

    public function test_equals_returns_false_for_different_currencies(): void
    {
        $a = new Money(1000, 'BRL');
        $b = new Money(1000, 'USD');

        $this->assertFalse($a->equals($b));
    }
}
