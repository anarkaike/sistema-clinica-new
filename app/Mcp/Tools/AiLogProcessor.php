<?php

namespace App\Mcp\Tools;

use Illuminate\Support\Facades\File;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;
use Laravel\Mcp\Server\Tool;
use App\Services\Ai\AiService; // Importar o AiService
use Illuminate\Support\Facades\Log;

class AiLogProcessor extends Tool
{
    protected string $description = <<<'MARKDOWN'
        Processa logs do navegador usando IA para resumo, indexação e sugestão de correções.
        Suporta filtragem por nível, conteúdo da mensagem e período de tempo.
    MARKDOWN;

    public function handle(Request $request): Response
    {
        $aiService = app(AiService::class);

        if (! $aiService->isEnabled()) {
            return Response::json([
                'status' => 'error',
                'message' => 'O serviço de IA não está habilitado ou disponível.',
            ]);
        }

        $level = $request->get('level');
        $messageContains = $request->get('message_contains');
        $startTime = $request->get('start_time');
        $endTime = $request->get('end_time');
        $limit = $request->get('limit', 500);

        $allLogs = [];
        $processedSources = [];

        // Processar logs do Frontend
        \Illuminate\Support\Facades\Log::channel('single')->info("DEBUG: Calling getFilteredLogs for frontend.");
        $frontendLogs = $this->getFilteredLogs('frontend', $level, $messageContains, $startTime, $endTime, $limit);
        $allLogs = array_merge($allLogs, $frontendLogs);
        $processedSources['frontend'] = [
            'raw_logs' => $frontendLogs,
            'ai_processed' => $this->processLogsWithAi($aiService, $frontendLogs, 'Resuma os seguintes logs do navegador: '),
        ];

        // Processar logs do Backend (Laravel)
        \Illuminate\Support\Facades\Log::channel('single')->info("DEBUG: Calling getFilteredLogs for backend.");
        $backendLogs = $this->getFilteredLogs('backend', $level, $messageContains, $startTime, $endTime, $limit);
        $allLogs = array_merge($allLogs, $backendLogs);
        $processedSources['backend'] = [
            'raw_logs' => $backendLogs,
            'ai_processed' => $this->processLogsWithAi($aiService, $backendLogs, 'Resuma os seguintes logs do backend Laravel: '),
        ];

        // Processar logs do Database (PostgreSQL)
        \Illuminate\Support\Facades\Log::channel('single')->info("DEBUG: Calling getFilteredLogs for database.");
        $databaseLogs = $this->getFilteredLogs('database', $level, $messageContains, $startTime, $endTime, $limit);
        $allLogs = array_merge($allLogs, $databaseLogs);
        $processedSources['database'] = [
            'raw_logs' => $databaseLogs,
            'ai_processed' => $this->processLogsWithAi($aiService, $databaseLogs, 'Analise detalhadamente os seguintes logs de queries do banco de dados, identificando padrões, problemas potenciais e eventos chave: '),
        ];

        // Gerar resumo global
        $globalAiSummary = $this->processLogsWithAi($aiService, $allLogs, 'Forneça uma análise consolidada dos logs de todas as fontes (frontend, backend, database).');

        $response = [
            'analysis' => $globalAiSummary['analysis'] ?? [],
            'sources' => $processedSources,
        ];

        return Response::json($response);
    }

    protected function processLogsWithAi(AiService $aiService, array $logs, string $promptPrefix): array
    {
        if (empty($logs)) {
            return ['analysis' => []];
        }

        $logMessages = array_map(fn($log) => $log['message'] ?? $log['raw'], $logs);
        
        $systemPrompt = config('ai.log_processor.system_prompt', 'Você é um especialista em análise de logs.');
        
        $structurePrompt = <<<'EOT'
        Analise os logs fornecidos abaixo.
        Retorne APENAS um JSON válido contendo uma chave "analysis" que é um array de objetos.
        Cada objeto deve representar um "insight" ou "problema" identificado e seguir esta estrutura:
        {
            "insight": "Descrição clara e concisa do problema ou padrão identificado.",
            "severity": "critical|error|warning|info",
            "recommendation": "Ação sugerida para resolver.",
            "related_log_entries": [
                "Cópia exata da linha de log original que justifica este insight (pode incluir várias linhas)"
            ]
        }
        Se não houver nada relevante, retorne um array vazio em "analysis".
        
        Logs para analisar:
        EOT;

        $fullPrompt = $systemPrompt . "\n\n" . $promptPrefix . "\n\n" . $structurePrompt . "\n" . json_encode($logMessages);

        try {
            $aiResponse = $aiService->suggest($fullPrompt, ['logs' => $logMessages]);
            
            // Tenta extrair JSON de blocos de código markdown
            if (preg_match('/```json\s*([\s\S]*?)\s*```/', $aiResponse, $matches)) {
                $cleanedResponse = $matches[1];
            } else {
                $cleanedResponse = $aiResponse;
            }
            
            $decodedResponse = json_decode($cleanedResponse, true);

            if (json_last_error() === JSON_ERROR_NONE && is_array($decodedResponse)) {
                return $decodedResponse;
            }
            
            // Fallback se não for JSON válido
            return [
                'analysis' => [
                    [
                        'insight' => 'Não foi possível estruturar a resposta da IA.',
                        'severity' => 'error',
                        'recommendation' => 'Verifique os logs brutos.',
                        'related_log_entries' => [],
                        'raw_ai_response' => $aiResponse
                    ]
                ]
            ];
        } catch (\Throwable $e) {
            \Illuminate\Support\Facades\Log::channel('single')->error('Erro ao processar logs com IA', [
                'error' => $e->getMessage(),
            ]);
            return ['analysis' => []];
        }
    }

    /**
     * Obtém logs filtrados dos arquivos de log com base na fonte.
     * @param string $source 'frontend', 'backend', 'database'
     */
    protected function getFilteredLogs(string $source, ?string $level, ?string $messageContains, ?string $startTime, ?string $endTime, int $limit): array
    {
        \Illuminate\Support\Facades\Log::channel('single')->info("DEBUG: getFilteredLogs called for source: {$source}");
        Log::channel('single')->info("DEBUG: Value of source before switch: {$source}");

        $logFiles = [];
        $logPath = storage_path('logs');

        switch ($source) {
            case 'frontend':
                if ($level) {
                    $logFiles = array_merge($logFiles, glob("{$logPath}/browser-{$level}-*.log"));
                } else {
                    $logFiles = array_merge($logFiles, glob("{$logPath}/browser-error-*.log"));
                    $logFiles = array_merge($logFiles, glob("{$logPath}/browser-warn-*.log"));
                    $logFiles = array_merge($logFiles, glob("{$logPath}/browser-info-*.log"));
                }
                if ($level) {
                    $logFiles[] = "{$logPath}/browser-{$level}.log";
                } else {
                    $logFiles[] = "{$logPath}/browser-error.log";
                    $logFiles[] = "{$logPath}/browser-warn.log";
                    $logFiles[] = "{$logPath}/browser-info.log";
                }
                break;
            case 'backend':
            case 'database':
                $logFiles[] = "{$logPath}/laravel.log";
                // Adicionar arquivos diários se existirem (após o arquivo atual)
                $dailyLogs = glob("{$logPath}/laravel-*.log");
                rsort($dailyLogs); // Ordenar arquivos diários por data decrescente
                $logFiles = array_merge($logFiles, $dailyLogs);
                break;
        }

        \Illuminate\Support\Facades\Log::channel('single')->info("DEBUG: Initial log files identified for source {$source}: " . json_encode($logFiles));

        $logFiles = array_unique($logFiles);
        $logFiles = array_filter($logFiles, function ($file) {
            $exists = File::exists($file);
            \Illuminate\Support\Facades\Log::channel('single')->info("DEBUG: Checking file existence: {$file} - " . ($exists ? 'Exists' : 'Does not exist'));
            return $exists;
        });

        \Illuminate\Support\Facades\Log::channel('single')->info("DEBUG: Final log files for source {$source}: " . json_encode($logFiles));

        $filteredLogs = [];
        foreach ($logFiles as $filePath) {
            \Illuminate\Support\Facades\Log::channel('single')->info("DEBUG: Attempting to read file: {$filePath}");
            if (count($filteredLogs) >= $limit) {
                \Illuminate\Support\Facades\Log::channel('single')->info("DEBUG: Limit reached before processing file: {$filePath}");
                break;
            }

            $handle = fopen($filePath, 'r');
if ($handle) {
    Log::channel('single')->info("DEBUG: File handle is valid for {$filePath} for source {$source}");
    // Ler o arquivo de trás para frente para obter os logs mais recentes primeiro (otimizado para memória e performance)
                $lines = [];
                $lineCount = 0;
                $buffer = '';
                $fileSize = filesize($filePath);
                $pos = $fileSize;
                $chunkSize = 4096; // Read in 4KB chunks

                // Loop backwards through the file in chunks
                while ($pos > 0 && $lineCount < $limit) {
                    $readSize = min($pos, $chunkSize);
                    $pos -= $readSize;
                    fseek($handle, $pos);
                    $chunk = fread($handle, $readSize);
                    $buffer = $chunk . $buffer; // Prepend chunk to buffer

                    // Split the buffer into lines
                    $tempLines = explode("\n", $buffer);

                    // Keep the first (potencialmente incompleta) line in the buffer for the next chunk
                    $buffer = array_shift($tempLines);

                    // Process lines from the current chunk (from newest to oldest)
                    foreach (array_reverse($tempLines) as $line) {
                        if (!empty(trim($line))) {
                            // Add to the beginning of $lines to maintain chronological order
                            array_unshift($lines, $line);
                    Log::channel('single')->info("DEBUG: Line added to lines array for source {$source}: {$line}");
                    $lineCount++;
                    if ($lineCount >= $limit) {
                        break 2; // Exit both loops once limit is reached
                    }
                        }
                    }
                }

                // Handle any remaining line in the buffer if it's a complete line and limit not reached
                if (!empty(trim($buffer)) && $lineCount < $limit) {
                    array_unshift($lines, $buffer);
                }

                fclose($handle);
                // $lines is now in chronological order and contains at most $limit lines

                foreach ($lines as $logLine) {
                    Log::channel('single')->info("DEBUG: Processing logLine for source {$source}: " . $logLine);
                    if (empty(trim($logLine))) {
                        continue;
                    }

                    // Filtrar logs de banco de dados se a fonte for 'database'
                    Log::channel('single')->info("DEBUG: Checking for [DB] Query in logLine for database source: " . $logLine . " - Result: " . (str_contains($logLine, '[DB] Query') ? 'true' : 'false'));
                    if ($source === 'database' && !str_contains($logLine, '[DB] Query')) {
                        \Illuminate\Support\Facades\Log::channel('single')->info("DEBUG: LogLine filtered out for database source (no [DB] Query): " . $logLine);
                        continue;
                    }
                    // Filtrar outros logs se a fonte for 'backend' e não for de banco de dados
                    if ($source === 'backend' && str_contains($logLine, '[DB] Query')) {
                        \Illuminate\Support\Facades\Log::channel('single')->info("DEBUG: Filtering out DB log for backend source: " . $logLine);
                        continue;
                    }

                    \Illuminate\Support\Facades\Log::channel('single')->info("DEBUG: Attempting regex match for logLine for source {$source}: " . $logLine);
                    $matchResult = preg_match('/^\[(\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2})\\] (\\w+)\\.(\\w+): (.*)/', $logLine, $matches);
                    \Illuminate\Support\Facades\Log::channel('single')->info("DEBUG: MatchResult for source {$source}: " . ($matchResult ? 'true' : 'false') . ", Matches: " . json_encode($matches));

                    $logEntry = ['raw' => $logLine, 'message' => $logLine]; // Default

                    if (preg_match('/^\[(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2})\] (\w+)\.(\w+): (.*)/', $logLine, $matches)) {
                        $logTimestamp = $matches[1];
                        $logLevel = strtolower($matches[3]);
                        $logMessage = $matches[4];

                        $logEntry = [
                            'timestamp' => $logTimestamp,
                            'level' => $logLevel,
                            'message' => $logMessage,
                            'raw' => $logLine,
                        ];

                        if ($level && $logLevel !== $level) {
                            continue;
                        }
                        if ($startTime && strtotime($logTimestamp) < strtotime($startTime)) {
                            continue;
                        }
                        if ($endTime && strtotime($logTimestamp) > strtotime($endTime)) {
                            continue;
                        }
                        Log::channel('single')->info("DEBUG: Regex matched for logLine for source {$source}. Level: {$logLevel}, Message: {$logMessage}");
                    }

                    if ($messageContains && ! str_contains(strtolower($logEntry['message']), strtolower($messageContains))) {
                        continue;
                    }

                    $filteredLogs[] = $logEntry;

                    if (count($filteredLogs) >= $limit) {
                        Log::channel('single')->info("DEBUG: Log limit reached for source {$source}. Total filtered: " . count($filteredLogs));
                        break 2; // Sair dos loops internos e externos
                    }
                }
            }
        }

        return array_reverse($filteredLogs);
    }
}
