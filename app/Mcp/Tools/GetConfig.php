<?php

namespace App\Mcp\Tools;

use Illuminate\JsonSchema\JsonSchema;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;
use Laravel\Mcp\Server\Tool;

class GetConfig extends Tool
{
    protected string $description = <<<'MARKDOWN'
        Retorna o valor de uma chave de configuração.
    MARKDOWN;

    public function handle(Request $request): Response
    {
        $key = (string) $request->get('key');
        $value = config($key);
        return Response::json(['key' => $key, 'value' => $value]);
    }

    public function schema(JsonSchema $schema): array
    {
        return [
            'key' => $schema->string()->description('Chave config, ex: database.default'),
        ];
    }
}

