<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Laravel\Mcp\Response;
use ReflectionClass;

class InspectMcpResponseCommand extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'app:inspect-mcp-response';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Inspects the Laravel\\Mcp\\Response class to list its methods.';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $reflection = new ReflectionClass(Response::class);
        $methods = $reflection->getMethods();

        $this->info("Methods of Laravel\\Mcp\\Response:");
        foreach ($methods as $method) {
            $this->line("- " . $method->getName());
        }
    }
}
