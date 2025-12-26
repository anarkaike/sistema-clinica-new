<?php

namespace App\Console\Commands;

use App\Mcp\Tools\AiLogProcessor;
use Illuminate\Console\Command;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;

class TestAiLogProcessorCommand extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'app:test-ai-log-processor {action=get_filtered_logs} {--level=} {--messageContains=} {--startTime=} {--endTime=} {--limit=100}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Test the AiLogProcessor MCP tool.';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $action = $this->argument('action');
        $level = $this->option('level');
        $messageContains = $this->option('messageContains');
        $startTime = $this->option('startTime');
        $endTime = $this->option('endTime');
        $limit = (int) $this->option('limit');

        $tool = app(AiLogProcessor::class);

        $requestData = [
            'action' => $action,
            'level' => $level,
            'message_contains' => $messageContains,
            'start_time' => $startTime,
            'end_time' => $endTime,
            'limit' => $limit,
        ];

        // Remove null values from requestData
        $requestData = array_filter($requestData, fn($value) => !is_null($value));

        $request = new Request($requestData);

        $this->info("Calling AiLogProcessor with action: {$action}");
        $this->line("Request data: " . json_encode($requestData, JSON_PRETTY_PRINT));

        try {
            $response = $tool->handle($request);
            $this->info("Response from AiLogProcessor:");
            $this->line(json_encode(json_decode($response->content()), JSON_PRETTY_PRINT));
        } catch (\Throwable $e) {
            $this->error("Error calling AiLogProcessor: " . $e->getMessage());
            $this->error($e->getTraceAsString());
        }
    }
}
