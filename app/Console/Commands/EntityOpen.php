<?php

namespace App\Console\Commands;

use App\Console\Commands\EntityStatus;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Artisan;

class EntityOpen extends Command
{
    protected $signature = 'entity:open {slug} {--layer=}';

    protected $description = 'Mostra o caminho de um componente/layer da entidade.';

    public function handle(): int
    {
        $slug = $this->argument('slug');
        $layer = $this->option('layer');

        Artisan::call('entity:status', ['slug' => $slug, '--json' => true]);
        $report = json_decode(Artisan::output(), true);
        if (! is_array($report)) {
            $this->error('Não foi possível obter o status.');
            return self::FAILURE;
        }

        $files = $report['files'] ?? [];
        if ($layer) {
            $match = collect($files)->first(fn ($r) => str_contains(strtolower($r['label'] ?? ''), strtolower($layer)));
            if (! $match) {
                $this->warn('Camada não encontrada.');
                return self::FAILURE;
            }
            $this->line($match['path'] ?? '-');
            return self::SUCCESS;
        }

        $this->table(['Componente', 'Path'], array_map(fn ($r) => [$r['label'] ?? '', $r['path'] ?? '-'], $files));
        return self::SUCCESS;
    }
}
