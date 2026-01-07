<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Artisan;

class EntityDescribe extends Command
{
    protected $signature = 'entity:describe {slug} {--json}';

    protected $description = 'Resumo compacto de uma entidade (camadas, campos, relações).';

    public function handle(): int
    {
        $slug = $this->argument('slug');
        Artisan::call('entity:status', ['slug' => $slug, '--json' => true]);
        $report = json_decode(Artisan::output(), true);
        if (! is_array($report)) {
            $this->error('Não foi possível obter o status.');
            return self::FAILURE;
        }

        if ($this->option('json')) {
            $this->line(json_encode([
                'entity' => $report['entity'] ?? $slug,
                'summary' => $report['summary'] ?? [],
                'files' => $report['files'] ?? [],
                'fields' => $report['fields'] ?? [],
                'relations' => $report['relations'] ?? [],
                'suggestions' => $report['suggestions'] ?? [],
            ], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
            return self::SUCCESS;
        }

        $this->info("Entidade: {$report['entity']} ({$report['slug']})");
        $sum = $report['summary'] ?? ['ok' => 0, 'issues' => 0, 'missing' => 0];
        $this->line(sprintf('Resumo → OK: %d | Questões: %d | Ausentes: %d', $sum['ok'] ?? 0, $sum['issues'] ?? 0, $sum['missing'] ?? 0));

        $this->newLine();
        $this->info('Camadas');
        $this->table(
            ['Segmento', 'Componente', 'Status'],
            array_map(fn ($r) => [$r['segment'] ?? '', $r['label'] ?? '', $r['status'] ?? ''], $report['files'] ?? [])
        );

        if (! empty($report['fields'])) {
            $this->newLine();
            $this->info('Campos');
            $this->table(
                ['Campo', 'Tipo', 'Nullable', 'Unique'],
                array_map(fn ($f) => [
                    $f['field'] ?? '',
                    $f['type'] ?? '',
                    ($f['nullable'] ?? false) ? 'Sim' : 'Não',
                    ($f['unique'] ?? false) ? 'Sim' : 'Não',
                ], $report['fields'])
            );
        }

        if (! empty($report['relations'])) {
            $this->newLine();
            $this->info('Relações');
            $this->table(
                ['Campo', 'Referência'],
                array_map(fn ($r) => [$r['field'] ?? '', $r['references'] ?? '-'], $report['relations'])
            );
        }

        if (! empty($report['suggestions'])) {
            $this->newLine();
            $this->info('Sugestões');
            foreach ($report['suggestions'] as $s) {
                $this->line("- {$s}");
            }
        }

        return self::SUCCESS;
    }
}
