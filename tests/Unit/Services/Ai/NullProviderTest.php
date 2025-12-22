<?php

namespace Tests\Unit\Services\Ai;

use App\Services\Ai\Providers\NullProvider;
use Tests\TestCase;

class NullProviderTest extends TestCase
{
    public function test_is_available_always_returns_true(): void
    {
        $provider = new NullProvider;

        $this->assertTrue($provider->isAvailable());
    }

    public function test_get_name_returns_null(): void
    {
        $provider = new NullProvider;

        $this->assertEquals('null', $provider->getName());
    }

    public function test_suggest_always_returns_null(): void
    {
        $provider = new NullProvider;

        $this->assertNull($provider->suggest('Qualquer erro', ['context' => 'test']));
    }
}
