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

    public function test_suggest_handles_empty_string_error(): void
    {
        Config::set('ai.enabled', true);
        Config::set('app.debug', true);

        $this->manager->shouldReceive('suggest')
            ->once()
            ->with('', [])
            ->andReturn(null);

        $result = $this->service->suggest('', []);

        $this->assertNull($result);
    }

    public function test_suggest_handles_complex_context(): void
    {
        Config::set('ai.enabled', true);
        Config::set('app.debug', true);

        $context = [
            'file' => 'Test.php',
            'line' => 42,
            'code' => 'function test() { return null; }',
            'stack' => ['trace1', 'trace2'],
        ];

        $this->manager->shouldReceive('suggest')
            ->once()
            ->with('Error message', $context)
            ->andReturn('Suggestion');

        $result = $this->service->suggest('Error message', $context);

        $this->assertEquals('Suggestion', $result);
    }

    public function test_suggest_handles_empty_context(): void
    {
        Config::set('ai.enabled', true);
        Config::set('app.debug', true);

        $this->manager->shouldReceive('suggest')
            ->once()
            ->with('Error', [])
            ->andReturn('Suggestion');

        $result = $this->service->suggest('Error', []);

        $this->assertEquals('Suggestion', $result);
    }

    public function test_is_enabled_handles_config_not_set(): void
    {
        Config::set('ai.enabled', null);
        Config::set('app.debug', true);

        $this->assertFalse($this->service->isEnabled());
    }

    public function test_is_enabled_handles_debug_not_set(): void
    {
        Config::set('ai.enabled', true);
        Config::set('app.debug', null);

        $this->assertFalse($this->service->isEnabled());
    }

    public function test_suggest_handles_long_error_messages(): void
    {
        Config::set('ai.enabled', true);
        Config::set('app.debug', true);

        $longError = str_repeat('Error message. ', 100);

        $this->manager->shouldReceive('suggest')
            ->once()
            ->with($longError, [])
            ->andReturn('Suggestion');

        $result = $this->service->suggest($longError, []);

        $this->assertEquals('Suggestion', $result);
    }

    public function test_suggest_handles_special_characters_in_error(): void
    {
        Config::set('ai.enabled', true);
        Config::set('app.debug', true);

        $specialError = 'Erro com acentos: áéíóú ção';

        $this->manager->shouldReceive('suggest')
            ->once()
            ->with($specialError, [])
            ->andReturn('Sugestão');

        $result = $this->service->suggest($specialError, []);

        $this->assertEquals('Sugestão', $result);
    }
}

