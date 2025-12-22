<?php

namespace Tests\Unit\Services\Ai;

use App\Services\Ai\Providers\OpenAiProvider;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class OpenAiProviderTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        Config::set('ai.openai.api_key', 'test-api-key');
        Config::set('ai.timeout', 5);
        Config::set('ai.max_retries', 2);
    }

    public function test_is_available_returns_true_when_api_key_is_set(): void
    {
        $provider = new OpenAiProvider('test-key');

        $this->assertTrue($provider->isAvailable());
    }

    public function test_is_available_returns_false_when_api_key_is_empty(): void
    {
        $provider = new OpenAiProvider('');

        $this->assertFalse($provider->isAvailable());
    }

    public function test_get_name_returns_openai(): void
    {
        $provider = new OpenAiProvider('test-key');

        $this->assertEquals('openai', $provider->getName());
    }

    public function test_suggest_returns_suggestion_on_successful_response(): void
    {
        Http::fake([
            'api.openai.com/*' => Http::response([
                'choices' => [
                    [
                        'message' => [
                            'content' => 'Sugestão de correção do erro',
                        ],
                    ],
                ],
            ], 200),
        ]);

        $provider = new OpenAiProvider('test-key');
        $suggestion = $provider->suggest('Erro de teste', []);

        $this->assertNotNull($suggestion);
        $this->assertEquals('Sugestão de correção do erro', $suggestion);
    }

    public function test_suggest_returns_null_on_failed_response(): void
    {
        Http::fake([
            'api.openai.com/*' => Http::response([], 500),
        ]);

        $provider = new OpenAiProvider('test-key');
        $suggestion = $provider->suggest('Erro de teste', []);

        $this->assertNull($suggestion);
    }

    public function test_suggest_returns_null_when_provider_not_available(): void
    {
        $provider = new OpenAiProvider('');

        $this->assertNull($provider->suggest('Erro de teste', []));
    }

    public function test_suggest_handles_exceptions_gracefully(): void
    {
        Http::fake(function () {
            throw new \Exception('Network error');
        });

        $provider = new OpenAiProvider('test-key');
        $suggestion = $provider->suggest('Erro de teste', []);

        $this->assertNull($suggestion);
    }
}
