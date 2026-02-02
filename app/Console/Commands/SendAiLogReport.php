<?php

namespace App\Console\Commands;

use App\Mcp\Tools\AiLogProcessor;
use App\Services\Integrations\EvolutionMessageService;
use Illuminate\Console\Command;
use Laravel\Mcp\Request;
use Illuminate\Support\Str;

class SendAiLogReport extends Command
{
    protected $signature = 'ai:report-whatsapp
                            {phone : Número de telefone (com DDD) para envio}
                            {--days=1 : Analisar logs dos últimos X dias}
                            {--business_id=1 : ID do business para contexto de envio}';

    protected $description = 'Gera um relatório de logs com IA e envia via WhatsApp (ClawdBot).';

    public function handle(AiLogProcessor $processor, EvolutionMessageService $evolutionService): int
    {
        $phone = $this->argument('phone');
        $days = (int) $this->option('days');
        $businessId = (int) $this->option('business_id');

        $this->info("🤖 Iniciando ClawdBot para análise de logs...");
        $this->info("📅 Período: Últimos {$days} dias");
        $this->info("📱 Destino: {$phone}");

        // 1. Executar Análise de Logs
        $startTime = now()->subDays($days)->toDateTimeString();
        
        $request = new Request([
            'levels' => 'error,warning', // Focar em erros e avisos
            'start_time' => $startTime,
            'limit' => 50, // Limitar para não estourar tamanho de mensagem
            'source' => 'all'
        ]);

        $this->comment("🔍 Analisando logs...");
        $response = $processor->handle($request);
        $data = json_decode($response->content(), true);

        // 2. Formatar Mensagem
        $report = $this->formatReport($data);

        // 3. Enviar via WhatsApp
        $this->comment("🚀 Enviando relatório via WhatsApp...");
        
        try {
            // Limpar número (apenas dígitos)
            $cleanPhone = preg_replace('/\D/', '', $phone);
            
            // Adicionar código do país se necessário (assumindo BR 55 se não tiver)
            if (strlen($cleanPhone) <= 11) {
                $cleanPhone = '55' . $cleanPhone;
            }

            $instance = config('notifications.channels.whatsapp.instance', 'default');
            
            $evolutionService->sendText([
                'business_id' => $businessId,
                'instance' => $instance,
                'number' => $cleanPhone,
                'text' => $report,
                'idempotencyKey' => Str::uuid()->toString(),
            ]);

            $this->info("✅ Relatório enviado com sucesso para {$cleanPhone}!");
            
        } catch (\Throwable $e) {
            $this->error("❌ Erro ao enviar WhatsApp: " . $e->getMessage());
            $this->notifyMacOsFailure($e->getMessage());
            return self::FAILURE;
        }

        return self::SUCCESS;
    }

    protected function notifyMacOsFailure(string $errorMessage): void
    {
        // Verifica se está rodando no macOS (Darwin)
        if (PHP_OS_FAMILY !== 'Darwin') {
            return;
        }

        $title = "ClawdBot Falhou ❌";
        $message = "Erro ao enviar WhatsApp: " . substr($errorMessage, 0, 100); // Limita tamanho
        
        // Escapar aspas para evitar erro no AppleScript
        $title = str_replace('"', '\"', $title);
        $message = str_replace('"', '\"', $message);

        // Executa notificação nativa
        exec("osascript -e 'display notification \"{$message}\" with title \"{$title}\" sound name \"Basso\"'");
    }

    protected function formatReport(array $data): string
    {
        $sb = [];
        $sb[] = "🤖 *ClawdBot Report*";
        $sb[] = "📅 " . now()->format('d/m/Y H:i');
        $sb[] = "";

        // Frontend
        $sb[] = "🖥️ *Frontend*";
        if (isset($data['sources']['frontend']['ai_processed']['analysis']) && !empty($data['sources']['frontend']['ai_processed']['analysis'])) {
            foreach ($data['sources']['frontend']['ai_processed']['analysis'] as $item) {
                $emoji = $this->getSeverityEmoji($item['severity'] ?? 'info');
                $sb[] = "{$emoji} *{$item['insight']}*";
                if (!empty($item['recommendation'])) {
                    $sb[] = "_Sugestão: {$item['recommendation']}_";
                }
                $sb[] = "";
            }
        } else {
            $sb[] = "✅ Nenhum insight crítico identificado.";
        }
        $sb[] = "";

        // Backend
        $sb[] = "⚙️ *Backend*";
        if (isset($data['sources']['backend']['ai_processed']['analysis']) && !empty($data['sources']['backend']['ai_processed']['analysis'])) {
            foreach ($data['sources']['backend']['ai_processed']['analysis'] as $item) {
                $emoji = $this->getSeverityEmoji($item['severity'] ?? 'info');
                $sb[] = "{$emoji} *{$item['insight']}*";
                if (!empty($item['recommendation'])) {
                    $sb[] = "_Sugestão: {$item['recommendation']}_";
                }
                $sb[] = "";
            }
        } else {
            $sb[] = "✅ Nenhum insight crítico identificado.";
        }

        // Raw logs summary if AI failed or empty
        if (empty($data['sources']['frontend']['ai_processed']['analysis']) && !empty($data['sources']['frontend']['raw_logs'])) {
             $count = count($data['sources']['frontend']['raw_logs']);
             $sb[] = "⚠️ *Frontend (Raw)*: {$count} logs brutos encontrados (IA não processou).";
        }

        $sb[] = "";
        $sb[] = "💡 _Copie este relatório e cole no agente Trae para análise detalhada._";

        return implode("\n", $sb);
    }

    protected function getSeverityEmoji(string $severity): string
    {
        return match (strtolower($severity)) {
            'critical' => '🚨',
            'error' => '🔴',
            'warning' => '⚠️',
            'info' => '🔵',
            default => '⚪',
        };
    }
}
