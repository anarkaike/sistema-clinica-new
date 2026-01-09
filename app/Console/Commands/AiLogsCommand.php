<?php

namespace App\Console\Commands;

use App\Mcp\Tools\AiLogProcessor;
use Illuminate\Console\Command;
use Laravel\Mcp\Request;

class AiLogsCommand extends Command
{
    protected $signature = 'ai:logs
                            {--levels=error,warning : Níveis de log separados por vírgula (ex: error,warning,info)}
                            {--messageContains= : Trecho que precisa estar presente na mensagem}
                            {--startTime= : Data/hora inicial (YYYY-MM-DD HH:MM:SS ou ISO8601)}
                            {--endTime= : Data/hora final}
                            {--limit=500 : Número máximo de entradas analisadas}
                            {--source=backend : Fonte específica (frontend|backend|database|all)}';

    protected $description = 'Executa o AiLogProcessor via CLI e retorna o JSON de insights.';

    public function handle(): int
    {
        $tool = app(AiLogProcessor::class);

        $sourcesOption = $this->option('source');
        if ($sourcesOption === 'all') {
            $sources = ['frontend', 'backend', 'database'];
        } else {
            $sources = array_map(
                fn ($source) => trim(strtolower($source)),
                explode(',', (string) $sourcesOption)
            );
        }

        $payload = [
            'levels' => $this->option('levels'),
            'message_contains' => $this->option('messageContains'),
            'start_time' => $this->option('startTime'),
            'end_time' => $this->option('endTime'),
            'limit' => (int) $this->option('limit'),
        ];

        $request = new Request($payload);
        $response = $tool->handle($request);
        $json = json_decode($response->content(), true);

        if (! in_array('frontend', $sources, true)) {
            unset($json['sources']['frontend']);
        }
        if (! in_array('backend', $sources, true)) {
            unset($json['sources']['backend']);
        }
        if (! in_array('database', $sources, true)) {
            unset($json['sources']['database']);
        }

        $this->line(json_encode($json, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

        return self::SUCCESS;
    }
}
