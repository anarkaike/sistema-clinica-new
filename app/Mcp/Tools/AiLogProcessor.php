<?php

namespace App\Mcp\Tools;

use App\Services\Logs\LogCleanupService;
use Carbon\Carbon;
use Illuminate\Support\Arr;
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
        $aiService = app(AiService::class);
        $aiAvailable = $aiService->isEnabled();
        $allowWithoutDebug = (bool) config('ai.log_processor.allow_without_debug', false);

        $aiGuidance = null;
        if (! $aiAvailable) {
            $aiGuidance = [
                'status' => $allowWithoutDebug ? 'warning' : 'error',
                'message' => 'Processamento com IA está indisponível. Ative APP_DEBUG=true e AI_ENABLED=true ou defina AI_LOG_PROCESSOR_ALLOW_PROD=true para usar em produção.',
                'requirements' => [
                    'APP_DEBUG=true',
                    'AI_ENABLED=true',
                    'AI_LOG_PROCESSOR_ALLOW_PROD=true (opcional para ambientes sem debug)',
                ],
            ];

            if (! $allowWithoutDebug) {
                return Response::json([
                    'status' => 'error',
                    'message' => $aiGuidance['message'],
                    'requirements' => $aiGuidance['requirements'],
                ]);
            }
        }

        $levels = $this->normalizeLevels($request->get('levels'));
        if (empty($levels)) {
            $levels = config('ai.log_processor.default_levels', ['error', 'warning']);
        }
        $messageContains = $request->get('message_contains');
        $startTimeInput = $request->get('start_time');
        $endTimeInput = $request->get('end_time');
        $limit = $request->get('limit', 500);

        $startTime = $this->parseDate($startTimeInput);
        if ($startTimeInput && ! $startTime) {
            return Response::json([
                'status' => 'error',
                'message' => 'start_time inválido. Utilize um formato ISO8601 ou YYYY-MM-DD HH:MM:SS.',
            ], 422);
        }

        $endTime = $this->parseDate($endTimeInput);
        if ($endTimeInput && ! $endTime) {
            return Response::json([
                'status' => 'error',
                'message' => 'end_time inválido. Utilize um formato ISO8601 ou YYYY-MM-DD HH:MM:SS.',
            ], 422);
        }

        $this->cleanSourceLogs('backend');
        $this->cleanSourceLogs('database');

        $allLogs = [];
        $processedSources = [];

        // Processar logs do Frontend
        \Illuminate\Support\Facades\Log::channel('single')->info("DEBUG: Calling getFilteredLogs for frontend.");
        $frontendLogs = $this->getFilteredLogs('frontend', $levels, $messageContains, $startTime, $endTime, $limit);
        $allLogs = array_merge($allLogs, $frontendLogs);
        $processedSources['frontend'] = [
            'raw_logs' => $frontendLogs,
            'ai_processed' => $this->processLogsWithAi($aiService, $frontendLogs, 'Resuma os seguintes logs do navegador: ', $aiAvailable),
        ];

        // Processar logs do Backend (Laravel)
        \Illuminate\Support\Facades\Log::channel('single')->info("DEBUG: Calling getFilteredLogs for backend.");
        $backendLogs = $this->getFilteredLogs('backend', $levels, $messageContains, $startTime, $endTime, $limit);
        $allLogs = array_merge($allLogs, $backendLogs);
        $processedSources['backend'] = [
            'raw_logs' => $backendLogs,
            'ai_processed' => $this->processLogsWithAi($aiService, $backendLogs, 'Resuma os seguintes logs do backend Laravel: ', $aiAvailable),
        ];

        // Processar logs do Database (PostgreSQL)
        \Illuminate\Support\Facades\Log::channel('single')->info("DEBUG: Calling getFilteredLogs for database.");
        $databaseLogs = $this->getFilteredLogs('database', $levels, $messageContains, $startTime, $endTime, $limit);
        $allLogs = array_merge($allLogs, $databaseLogs);
        $processedSources['database'] = [
            'raw_logs' => $databaseLogs,
            'ai_processed' => $this->processLogsWithAi($aiService, $databaseLogs, 'Analise detalhadamente os seguintes logs de queries do banco de dados, identificando padrões, problemas potenciais e eventos chave: ', $aiAvailable),
        ];

        // Gerar resumo global
        $globalAiSummary = $this->processLogsWithAi($aiService, $allLogs, 'Forneça uma análise consolidada dos logs de todas as fontes (frontend, backend, database).', $aiAvailable);

        $response = [
            'analysis' => $globalAiSummary['analysis'] ?? [],
            'sources' => $processedSources,
            'meta' => [
                'ai' => [
                    'available' => $aiAvailable,
                    'guidance' => $aiGuidance,
                ],
                'global' => Arr::except($globalAiSummary, ['analysis']),
            ],
        ];

        return Response::json($response);
    }

    protected function processLogsWithAi(AiService $aiService, array $logs, string $promptPrefix, bool $aiAvailable): array
    {
        if (empty($logs)) {
            return ['analysis' => []];
        }

        if (! $aiAvailable) {
            return [
                'analysis' => [],
                'status' => 'skipped',
                'message' => 'Processamento com IA desativado. Consulte os requisitos em meta.ai.guidance para habilitar.',
            ];
        }

        $logMessages = array_map(fn ($log) => $log['message'] ?? $log['raw'], $logs);
        $maxChars = (int) config('ai.log_processor.max_chars', 12000);
        $logMessages = $this->truncateLogs($logMessages, $maxChars, $wasTruncated);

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
                if ($wasTruncated) {
                    $decodedResponse['meta']['truncated'] = true;
                }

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
            return ['analysis' => []];
        }
    }

    /**
     * Obtém logs filtrados dos arquivos de log com base na fonte.
     * @param string $source 'frontend', 'backend', 'database'
     */
    protected function getFilteredLogs(string $source, array $levels, ?string $messageContains, ?Carbon $startTime, ?Carbon $endTime, int $limit): array
    {
        $logFiles = [];
        $logPath = storage_path('logs');

        switch ($source) {
            case 'frontend':
                $targetLevels = empty($levels) ? ['error', 'warn', 'info'] : $levels;
                foreach ($targetLevels as $lvl) {
                    $logFiles = array_merge($logFiles, glob("{$logPath}/browser-{$lvl}-*.log") ?: []);
                    $logFiles[] = "{$logPath}/browser-{$lvl}.log";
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

        $logFiles = array_unique($logFiles);
        $logFiles = array_filter($logFiles, function ($file) {
            $exists = File::exists($file);
            return $exists;
        });

        $filteredLogs = [];
        foreach ($logFiles as $filePath) {
            if (count($filteredLogs) >= $limit) {
                break;
            }

            $handle = fopen($filePath, 'r');
            if ($handle) {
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
                        if (! empty(trim($line))) {
                            array_unshift($lines, $line);
                            $lineCount++;
                            if ($lineCount >= $limit) {
                                break 2;
                            }
                        }
                    }
                }

                // Handle any remaining line in the buffer if it's a complete line and limit not reached
                if (!empty(trim($buffer)) && $lineCount < $limit) {
                    array_unshift($lines, $buffer);
                }

                fclose($handle);
                foreach ($lines as $logLine) {
                    if (empty(trim($logLine))) {
                        continue;
                    }

                    if ($source === 'database' && ! str_contains($logLine, '[DB] Query')) {
                        continue;
                    }
                    if ($source === 'backend' && str_contains($logLine, '[DB] Query')) {
                        continue;
                    }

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

                        if (! empty($levels) && ! in_array($logLevel, $levels, true)) {
                            continue;
                        }
                        if ($startTime && Carbon::parse($logTimestamp) < $startTime) {
                            continue;
                        }
                        if ($endTime && Carbon::parse($logTimestamp) > $endTime) {
                            continue;
                        }
                    }

                    if ($messageContains && ! str_contains(mb_strtolower($logEntry['message']), mb_strtolower($messageContains))) {
                        continue;
                    }

                    $filteredLogs[] = $logEntry;
                    if (count($filteredLogs) >= $limit) {
                        break 2;
                    }
                }
            }
        }

        return array_reverse($filteredLogs);
    }

    /**
     * @param  string|array|null  $levels
     */
    protected function normalizeLevels($levels): array
    {
        if (is_null($levels)) {
            return [];
        }

        if (is_string($levels)) {
            $levels = explode(',', $levels);
        }

        $allowed = ['critical', 'error', 'warning', 'warn', 'info', 'debug'];

        return array_values(array_unique(array_filter(array_map(function ($level) use ($allowed) {
            $normalized = strtolower(trim((string) $level));
            return in_array($normalized, $allowed, true) ? $normalized : null;
        }, $levels))));
    }

    protected function parseDate(?string $value): ?Carbon
    {
        if (empty($value)) {
            return null;
        }

        try {
            return Carbon::parse($value)->setTimezone('UTC');
        } catch (\Throwable $e) {
            return null;
        }
    }

    protected function truncateLogs(array $messages, int $maxChars, ?bool &$truncated = false): array
    {
        $truncated = false;
        if ($maxChars <= 0) {
            return $messages;
        }

        $collector = [];
        $currentLength = 0;
        foreach ($messages as $message) {
            $length = mb_strlen($message);
            if ($currentLength + $length > $maxChars) {
                $available = $maxChars - $currentLength;
                if ($available > 0) {
                    $collector[] = mb_substr($message, 0, $available) . '...';
                    $truncated = true;
                }
                break;
            }
            $collector[] = $message;
            $currentLength += $length;
        }

        if (count($collector) < count($messages)) {
            $truncated = true;
        }

        return $collector;
    }

    protected function cleanSourceLogs(string $source): void
    {
        $keepDays = (int) data_get(config('ai.log_processor.keep_days'), $source, 0);
        if ($keepDays <= 0) {
            return;
        }

        if ($source === 'frontend') {
            app(LogCleanupService::class)->cleanBrowserLogs($keepDays);
            return;
        }

        $logPath = storage_path('logs');
        $pattern = match ($source) {
            'backend', 'database' => 'laravel-*.log',
            default => null,
        };

        if (! $pattern) {
            return;
        }

        $threshold = Carbon::now()->subDays($keepDays)->startOfDay()->getTimestamp();
        $files = glob($logPath . DIRECTORY_SEPARATOR . $pattern) ?: [];
        foreach ($files as $file) {
            $lastModified = @filemtime($file) ?: 0;
            if ($lastModified < $threshold) {
                File::delete($file);
            }
        }
    }
}
