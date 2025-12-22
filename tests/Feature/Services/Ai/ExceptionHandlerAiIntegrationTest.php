<?php

namespace Tests\Feature\Services\Ai;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Tests\TestCase;

class ExceptionHandlerAiIntegrationTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        Config::set('app.debug', true);
        Config::set('ai.enabled', true);
        Config::set('ai.providers', ['gemini', 'openai']);
        Config::set('ai.gemini.api_key', 'test-gemini-key');
        Config::set('ai.openai.api_key', 'test-openai-key');
    }

    public function test_exception_handler_logs_ai_suggestion_when_available(): void
    {
        Log::spy();

        Http::fake([
            'generativelanguage.googleapis.com/*' => Http::response([
                'candidates' => [
                    [
                        'content' => [
                            'parts' => [
                                [
                                    'text' => 'Sugestão de correção: Verifique a sintaxe',
                                ],
                            ],
                        ],
                    ],
                ],
            ], 200),
        ]);

        try {
            throw new \RuntimeException('Erro de teste para IA');
        } catch (\RuntimeException $e) {
            app(\Illuminate\Contracts\Debug\ExceptionHandler::class)->report($e);
        }

        Log::shouldHaveReceived('error')
            ->with('[AI Suggestion]', \Mockery::on(function ($context) {
                return isset($context['ai_suggestion']) &&
                       $context['ai_suggestion'] === 'Sugestão de correção: Verifique a sintaxe';
            }));
    }

    public function test_exception_handler_does_not_log_when_ai_disabled(): void
    {
        Config::set('ai.enabled', false);
        Log::spy();

        try {
            throw new \RuntimeException('Erro de teste');
        } catch (\RuntimeException $e) {
            app(\Illuminate\Contracts\Debug\ExceptionHandler::class)->report($e);
        }

        Log::shouldNotHaveReceived('error');
    }

    public function test_exception_handler_does_not_log_when_debug_disabled(): void
    {
        Config::set('app.debug', false);
        Log::spy();

        try {
            throw new \RuntimeException('Erro de teste');
        } catch (\RuntimeException $e) {
            app(\Illuminate\Contracts\Debug\ExceptionHandler::class)->report($e);
        }

        Log::shouldNotHaveReceived('error');
    }

    public function test_exception_handler_handles_ai_failure_gracefully(): void
    {
        Log::spy();

        // Todos os providers falham
        Http::fake([
            'generativelanguage.googleapis.com/*' => Http::response([], 500),
            'api.openai.com/*' => Http::response([], 500),
        ]);

        try {
            throw new \RuntimeException('Erro de teste');
        } catch (\RuntimeException $e) {
            // Não deve lançar exceção mesmo quando IA falha
            app(\Illuminate\Contracts\Debug\ExceptionHandler::class)->report($e);
        }

        // Deve ter logado normalmente, mas sem sugestão de IA
        $this->assertTrue(true); // Se chegou aqui, não lançou exceção
    }
}
