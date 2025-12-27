<?php

namespace App\\Logging\\Taps;

use App\\Mcp\\Tools\\AiLogProcessor;
use Illuminate\\Log\\Logger;
use Laravel\\Mcp\\Request; // Importar a classe Request do Laravel MCP

class AiLogProcessorTap
{
    /**
     * Customize the given logger instance.
     *
     * @param  \\Illuminate\\Log\\Logger  $logger
     * @return void
     */
    public function __invoke(Logger $logger)
    {
        foreach ($logger->getHandlers() as $handler) {
            $handler->pushProcessor(function ($record) {
                // Verifica se o serviço de IA está habilitado antes de processar
                $aiService = app(\\App\\Services\\Ai\\AiService::class);
                if (! $aiService->isEnabled()) {
                    return $record;
                }

                // Cria uma "requisição" simulada para o AiLogProcessor
                // O AiLogProcessor espera um array de logs, então vamos passar o log atual
                $requestData = [
                    'action' => 'summarize', // Ou 'index', 'suggest', dependendo da necessidade
                    'logs' => [$record->message], // Passa a mensagem do log atual
                    'level' => $record->level->getName(),
                ];

                $aiLogProcessor = app(AiLogProcessor::class);
                $mcpRequest = new Request($requestData); // Usar a classe Request do Laravel MCP

                try {
                    $response = $aiLogProcessor->handle($mcpRequest);
                    $processedData = json_decode($response->content(), true);

                    // Adiciona o resultado do processamento de IA ao contexto do log
                    if (isset($processedData['summary'])) {
                        $record->extra['ai_summary'] = $processedData['summary'];
                    }
                    // Você pode adicionar outros dados processados pela IA aqui
                } catch (\\Throwable $e) {
                    // Em caso de erro no processamento de IA, loga o erro e continua
                    // para não interromper o fluxo de logging original
                    \Illuminate\Support\Facades\Log::channel('single')->error('Erro ao processar log com IA', [
                        'original_log' => $record->message,
                        'error' => $e->getMessage(),
                        'file' => $e->getFile(),
                        'line' => $e->getLine(),
                    ]);
                }

                return $record;
            });
        }
    }
}
