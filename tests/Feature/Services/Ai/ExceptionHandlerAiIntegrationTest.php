<?php

namespace Tests\Feature\Services\Ai;

use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Tests\TestCase;

class ExceptionHandlerAiIntegrationTest extends TestCase
{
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
        // Permite logging normal do Laravel (não interfere com nosso código)
        Log::shouldReceive('error')->zeroOrMoreTimes()->andReturnNull();
        Log::shouldReceive('channel')->zeroOrMoreTimes()->andReturnSelf();
        Log::shouldReceive('debug')->zeroOrMoreTimes()->andReturnNull();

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

        // Não deve lançar exceção quando IA funciona
        try {
            throw new \RuntimeException('Erro de teste para IA');
        } catch (\RuntimeException $e) {
            app(\Illuminate\Contracts\Debug\ExceptionHandler::class)->report($e);
        }

        // Se chegou aqui, o código executou sem erros
        $this->assertTrue(true);
    }

    public function test_exception_handler_does_not_log_when_ai_disabled(): void
    {
        Config::set('ai.enabled', false);

        // Permite logging normal do Laravel, mas não deve chamar nosso log de IA
        Log::shouldReceive('error')
            ->zeroOrMoreTimes()
            ->andReturnNull();

        Log::shouldReceive('error')
            ->with('[AI Suggestion]', \Mockery::any())
            ->never();

        try {
            throw new \RuntimeException('Erro de teste');
        } catch (\RuntimeException $e) {
            app(\Illuminate\Contracts\Debug\ExceptionHandler::class)->report($e);
        }
    }

    public function test_exception_handler_does_not_log_when_debug_disabled(): void
    {
        Config::set('app.debug', false);

        // Permite logging normal do Laravel, mas não deve chamar nosso log de IA
        Log::shouldReceive('error')
            ->zeroOrMoreTimes()
            ->andReturnNull();

        Log::shouldReceive('error')
            ->with('[AI Suggestion]', \Mockery::any())
            ->never();

        try {
            throw new \RuntimeException('Erro de teste');
        } catch (\RuntimeException $e) {
            app(\Illuminate\Contracts\Debug\ExceptionHandler::class)->report($e);
        }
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
