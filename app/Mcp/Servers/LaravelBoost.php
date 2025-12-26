<?php

namespace App\Mcp\Servers;

use Laravel\Mcp\Server;

class LaravelBoost extends Server
{
    protected string $name = 'laravel-boost';

    protected string $version = '0.0.1';

    protected string $instructions = <<<'MARKDOWN'
        Instructions describing how to use the server and its features.
    MARKDOWN;

    protected array $tools = [
                \App\Mcp\Tools\DatabaseSchema::class,
                \App\Mcp\Tools\ApplicationInfo::class,
                \App\Mcp\Tools\ListEnvVars::class,
                \App\Mcp\Tools\GetConfig::class,
                \App\Mcp\Tools\AiLogProcessor::class,
            ];

    protected array $resources = [];

    protected array $prompts = [];
}
