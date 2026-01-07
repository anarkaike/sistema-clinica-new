<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Artisan;

class EntityDiff extends Command
{
    protected $signature = 'entity:diff {slug} {--json}';

    protected $description = 'Mostra diferenças (ausentes) entre blueprint e código para uma entidade.';

    public function handle(): int
    {
        $slug = $this->argument('slug');
        Artisan::call('entity:status', ['slug' => $slug, '--json' => true]);
        $report = json_decode(Artisan::output(), true);
        if (! is_array($report)) {
            $this->error('Não foi possível obter o status.');
            return self::FAILURE;
        }

        $files = array_values(array_filter($report['files'] ?? [], fn ($r) => ($r['status'] ?? '') !== 'OK' && ($r['status'] ?? '') !== 'Presente'));
        $fields = array_values(array_filter($report['fields'] ?? [], fn ($f) =>
            ($f['migration'] ?? true) === false ||
            ($f['model_fillable'] ?? true) === false ||
            ($f['resource'] ?? true) === false ||
            ($f['request'] ?? true) === false
        ));
        $relations = array_values(array_filter($report['relations'] ?? [], fn ($r) =>
            ($r['migration_fk'] ?? true) === false ||
            ($r['model_method'] ?? true) === false
        ));

        $payload = [
            'entity' => $report['entity'] ?? $slug,
            'slug' => $slug,
            'files_missing' => $files,
            'fields_missing' => $fields,
            'relations_missing' => $relations,
        ];

        if ($this->option('json')) {
            $this->line(json_encode($payload, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
            return self::SUCCESS;
        }

        $this->info("Diff da entidade: {$payload['entity']} ({$payload['slug']})");
        if ($files) {
            $this->newLine();
            $this->info('Arquivos ausentes/issue');
            $this->table(['Segmento', 'Componente', 'Status', 'Notas'], array_map(fn ($r) => [
                $r['segment'] ?? '',
                $r['label'] ?? '',
                $r['status'] ?? '',
                $r['notes'] ?? '',
            ], $files));
        }
        if ($fields) {
            $this->newLine();
            $this->info('Campos divergentes');
            $this->table(['Campo', 'Migration', 'Model', 'Resource', 'Request'], array_map(fn ($f) => [
                $f['field'] ?? '',
                $this->flag($f['migration']),
                $this->flag($f['model_fillable']),
                $this->flag($f['resource']),
                $this->flag($f['request']),
            ], $fields));
        }
        if ($relations) {
            $this->newLine();
            $this->info('Relações divergentes');
            $this->table(['Campo', 'Migration FK', 'Model relation'], array_map(fn ($r) => [
                $r['field'] ?? '',
                $this->flag($r['migration_fk']),
                $this->flag($r['model_method']),
            ], $relations));
        }

        return self::SUCCESS;
    }

    protected function flag($v): string
    {
        return match ($v) {
            true => 'OK',
            false => 'Falta',
            default => 'n/d',
        };
    }
}
