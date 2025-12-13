<?php

namespace App\Mcp\Tools;

use Illuminate\Support\Facades\File;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;
use Laravel\Mcp\Server\Tool;

class ListEnvVars extends Tool
{
    protected string $description = <<<'MARKDOWN'
        Lista variáveis disponíveis no arquivo .env.
    MARKDOWN;

    public function handle(Request $request): Response
    {
        $path = base_path('.env');
        $vars = [];
        if (File::exists($path)) {
            foreach (preg_split('/\r?\n/', File::get($path)) as $line) {
                if ($line === '' || str_starts_with($line, '#')) {
                    continue;
                }
                if (($pos = strpos($line, '=')) !== false) {
                    $vars[] = substr($line, 0, $pos);
                }
            }
        }

        return Response::json($vars);
    }
}
