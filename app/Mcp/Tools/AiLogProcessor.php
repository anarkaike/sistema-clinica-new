<?php

namespace App\Mcp\Tools;

use Illuminate\Support\Facades\File;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;
use Laravel\Mcp\Server\Tool;
use App\Services\Ai\AiService; // Importar o AiService

class AiLogProcessor extends Tool
{
    protected string $description = <<<'MARKDOWN'
        Processa logs do navegador usando IA para resumo, indexação e sugestão de correções.
        Suporta filtragem por nível, conteúdo da mensagem e período de tempo.
    MARKDOWN;

    public function handle(Request $request): Response
    {
        $aiService = app(AiService::class); // Resolvendo o serviço de IA

        if (! $aiService->isEnabled()) {
            return Response::json([
                'status' => 'error',
                'message' => 'O serviço de IA não está habilitado ou disponível.',
            ]);
        }

        $action = $request->get('action', 'summarize'); // 'summarize', 'index', 'suggest', 'get_filtered_logs'
        $level = $request->get('level');
        $messageContains = $request->get('message_contains');
        $startTime = $request->get('start_time');
        $endTime = $request->get('end_time');
        $limit = $request->get('limit', 100); // Limite de logs a serem processados

        $logs = $this->getFilteredLogs($level, $messageContains, $startTime, $endTime, $limit);

        $result = [];

        switch ($action) {
            case 'summarize':
                if (empty($logs)) {
                    $summary = 'Nenhum log encontrado para resumir com os filtros fornecidos.';
                } else {
                    $summary = $aiService->suggest('Resuma os seguintes logs do navegador: ' . json_encode($logs), ['logs' => $logs]);
                }
                $result = ['summary' => $summary];
                break;
            case 'index':
                if (empty($logs)) {
                    $index = 'Nenhum log encontrado para indexar com os filtros fornecidos.';
                } else {
                    $index = $aiService->suggest('Indexe os seguintes logs do navegador para facilitar a busca: ' . json_encode($logs), ['logs' => $logs]);
                }
                $result = ['index' => $index];
                break;
            case 'suggest':
                $errorLog = $request->get('error_log');
                if ($errorLog) {
                    $suggestion = $aiService->suggest('Sugira uma correção para o seguinte erro do navegador: ' . $errorLog, ['error_log' => $errorLog]);
                    $result = ['suggestion' => $suggestion];
                } else {
                    $result = ['status' => 'error', 'message' => 'Nenhum log de erro fornecido para sugestão.'];
                }
                break;
            case 'get_filtered_logs':
                $result = ['logs' => $logs];
                break;
            default:
                $result = ['status' => 'error', 'message' => 'Ação desconhecida.'];
                break;
        }

        return Response::json($result);
    }

    /**
     * Obtém logs filtrados dos arquivos de log do navegador.
     */
    protected function getFilteredLogs(?string $level, ?string $messageContains, ?string $startTime, ?string $endTime, int $limit): array
    {
        $logFiles = [];
        $logPath = storage_path('logs');
        $datePattern = date('Y-m-d'); // Padrão para a data atual

        if ($level) {
            // Busca por arquivos de log com o nível especificado e sufixo de data
            $logFiles = array_merge($logFiles, glob("{$logPath}/browser-{$level}-*.log"));
        } else {
            // Se nenhum nível for especificado, busca em todos os arquivos de log do navegador com sufixo de data
            $logFiles = array_merge($logFiles, glob("{$logPath}/browser-error-*.log"));
            $logFiles = array_merge($logFiles, glob("{$logPath}/browser-warn-*.log"));
            $logFiles = array_merge($logFiles, glob("{$logPath}/browser-info-*.log"));
        }

        // Adiciona o arquivo de log sem data, caso exista e seja usado para o dia atual antes da rotação
        if ($level) {
            $logFiles[] = "{$logPath}/browser-{$level}.log";
        } else {
            $logFiles[] = "{$logPath}/browser-error.log";
            $logFiles[] = "{$logPath}/browser-warn.log";
            $logFiles[] = "{$logPath}/browser-info.log";
        }

        // Remove duplicatas e garante que os arquivos existem
        $logFiles = array_unique($logFiles);
        $logFiles = array_filter($logFiles, function ($file) {
            return File::exists($file);
        });

        $allLogs = [];
        foreach ($logFiles as $filePath) {
            if (File::exists($filePath)) {
                $content = File::get($filePath);
                $lines = explode("\n", $content);
                foreach ($lines as $line) {
                    if (empty(trim($line))) {
                        continue;
                    }
                    $allLogs[] = $line;
                }
            }
        }

        // Inverte a ordem para processar os logs mais recentes primeiro
        $allLogs = array_reverse($allLogs);

        $filteredLogs = [];
        foreach ($allLogs as $logLine) {
            // Exemplo de formato de log: [2023-10-27 10:00:00] local.ERROR: Mensagem de erro {"timestamp":"2023-10-27T10:00:00.000000Z"}
            // Tentativa de parsear a linha de log para extrair informações
            if (preg_match('/^\[(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2})\] (\w+)\.(\w+): (.*)/', $logLine, $matches)) {
                $logTimestamp = $matches[1];
                $logLevel = strtolower($matches[3]); // error, warn, info
                $logMessage = $matches[4];

                $logEntry = [
                    'timestamp' => $logTimestamp,
                    'level' => $logLevel,
                    'message' => $logMessage,
                    'raw' => $logLine,
                ];

                // Aplica filtros
                if ($level && $logLevel !== $level) {
                    continue;
                }
                if ($messageContains && ! str_contains(strtolower($logMessage), strtolower($messageContains))) {
                    continue;
                }
                if ($startTime && strtotime($logTimestamp) < strtotime($startTime)) {
                    continue;
                }
                if ($endTime && strtotime($logTimestamp) > strtotime($endTime)) {
                    continue;
                }

                $filteredLogs[] = $logEntry;

                if (count($filteredLogs) >= $limit) {
                    break;
                }
            } else {
                // Se não conseguir parsear, adiciona a linha bruta e tenta aplicar filtros básicos
                $logEntry = ['raw' => $logLine];
                if ($messageContains && ! str_contains(strtolower($logLine), strtolower($messageContains))) {
                    continue;
                }
                $filteredLogs[] = $logEntry;
                if (count($filteredLogs) >= $limit) {
                    break;
                }
            }
        }

        return array_reverse($filteredLogs); // Retorna na ordem cronológica original
    }
}
