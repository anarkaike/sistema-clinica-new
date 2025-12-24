<?php

namespace Tests\Unit\Services\Ai;

use App\Services\Ai\AiService;
use App\Services\Ai\AiServiceManager;
use Illuminate\Support\Facades\Config;
use Mockery;
use Tests\TestCase;

class AiServiceTest extends TestCase
{
    protected AiServiceManager $manager;
    protected AiService $service;

    protected function setUp(): void
    {
        parent::setUp();
        $this->manager = Mockery::mock(AiServiceManager::class);
        $this->service = new AiService($this->manager);
    }

    protected function tearDown(): void
    {
        Mockery::close();
        parent::tearDown();
    }

    public function test_suggest_returns_null_when_not_enabled(): void
    {
        Config::set('ai.enabled', false);

        $result = $this->service->suggest('Error', []);

        $this->assertNull($result);
        $this->manager->shouldNotHaveReceived('suggest');
    }

    public function test_suggest_returns_null_when_debug_disabled(): void
    {
        Config::set('ai.enabled', true);
        Config::set('app.debug', false);

        $result = $this->service->suggest('Error', []);

        $this->assertNull($result);
        $this->manager->shouldNotHaveReceived('suggest');
    }

    public function test_suggest_delegates_to_manager_when_enabled(): void
    {
        Config::set('ai.enabled', true);
        Config::set('app.debug', true);

        $this->manager->shouldReceive('suggest')
            ->once()
            ->with('Error', ['context' => 'test'])
            ->andReturn('Sugestão de correção');

        $result = $this->service->suggest('Error', ['context' => 'test']);

        $this->assertEquals('Sugestão de correção', $result);
    }

    public function test_is_enabled_returns_false_when_config_disabled(): void
    {
        Config::set('ai.enabled', false);
        Config::set('app.debug', true);

        $this->assertFalse($this->service->isEnabled());
    }

    public function test_is_enabled_returns_false_when_debug_disabled(): void
    {
        Config::set('ai.enabled', true);
        Config::set('app.debug', false);

        $this->assertFalse($this->service->isEnabled());
    }

    public function test_is_enabled_returns_true_when_both_enabled(): void
    {
        Config::set('ai.enabled', true);
        Config::set('app.debug', true);

        $this->assertTrue($this->service->isEnabled());
    }

    public function test_suggest_returns_null_from_manager(): void
    {
        Config::set('ai.enabled', true);
        Config::set('app.debug', true);

        $this->manager->shouldReceive('suggest')
            ->once()
            ->with('Error', [])
            ->andReturn(null);

        $result = $this->service->suggest('Error', []);

        $this->assertNull($result);
    }
}

