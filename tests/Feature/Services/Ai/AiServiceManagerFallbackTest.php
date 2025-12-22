<?php

namespace Tests\Feature\Services\Ai;

use App\Services\Ai\AiServiceManager;
use App\Services\Ai\Providers\NullProvider;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class AiServiceManagerFallbackTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        Config::set('ai.enabled', true);
        Config::set('app.debug', true);
        Config::set('ai.providers', ['gemini', 'openai']);
    }

    public function test_manager_falls_back_to_second_provider_when_first_fails(): void
    {
        // Gemini falha
        Http::fake([
            'generativelanguage.googleapis.com/*' => Http::response([], 500),
            // OpenAI funciona
            'api.openai.com/*' => Http::response([
                'choices' => [
                    [
                        'message' => [
                            'content' => 'Sugestão do OpenAI',
                        ],
                    ],
                ],
            ], 200),
        ]);

        Config::set('ai.gemini.api_key', 'test-gemini-key');
        Config::set('ai.openai.api_key', 'test-openai-key');

        $manager = new AiServiceManager;
        $suggestion = $manager->suggest('Erro de teste', []);

        $this->assertNotNull($suggestion);
        $this->assertEquals('Sugestão do OpenAI', $suggestion);
    }

    public function test_manager_returns_null_when_all_providers_fail(): void
    {
        // Ambos falham
        Http::fake([
            'generativelanguage.googleapis.com/*' => Http::response([], 500),
            'api.openai.com/*' => Http::response([], 500),
        ]);

        Config::set('ai.gemini.api_key', 'test-gemini-key');
        Config::set('ai.openai.api_key', 'test-openai-key');

        $manager = new AiServiceManager;
        $suggestion = $manager->suggest('Erro de teste', []);

        // NullProvider sempre retorna null, então o resultado final é null
        $this->assertNull($suggestion);
    }

    public function test_manager_uses_first_available_provider(): void
    {
        // Gemini funciona
        Http::fake([
            'generativelanguage.googleapis.com/*' => Http::response([
                'candidates' => [
                    [
                        'content' => [
                            'parts' => [
                                [
                                    'text' => 'Sugestão do Gemini',
                                ],
                            ],
                        ],
                    ],
                ],
            ], 200),
        ]);

        Config::set('ai.gemini.api_key', 'test-gemini-key');
        Config::set('ai.openai.api_key', ''); // OpenAI não disponível

        $manager = new AiServiceManager;
        $suggestion = $manager->suggest('Erro de teste', []);

        $this->assertNotNull($suggestion);
        $this->assertEquals('Sugestão do Gemini', $suggestion);
    }
}
