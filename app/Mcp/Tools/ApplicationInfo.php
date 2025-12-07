<?php

namespace App\Mcp\Tools;

use Illuminate\Support\Facades\File;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;
use Laravel\Mcp\Server\Tool;

class ApplicationInfo extends Tool
{
    protected string $description = <<<'MARKDOWN'
        Retorna informações da aplicação: versões e pacotes do composer.
    MARKDOWN;

    public function handle(Request $request): Response
    {
        $phpVersion = PHP_VERSION;
        $laravelVersion = app()->version();

        $packages = [];
        $composer = base_path('composer.json');
        if (File::exists($composer)) {
            $json = json_decode(File::get($composer), true);
            foreach (($json['require'] ?? []) as $name => $ver) {
                $packages[] = ['package_name' => $name, 'version' => $ver];
            }
        }

        return Response::json([
            'php_version' => $phpVersion,
            'laravel_version' => $laravelVersion,
            'packages' => $packages,
        ]);
    }
}

