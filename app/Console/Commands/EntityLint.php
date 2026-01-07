<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Artisan;

class EntityLint extends Command
{
    protected $signature = 'entity:lint {slug?} {--all} {--ci} {--json}';

    protected $description = 'Valida pendências (ausentes/issue) de uma ou todas entidades usando o report do entity:status.';

    public function handle(): int
    {
        $slug = $this->argument('slug');
        $all = $this->option('all');

        if ($slug && $all) {
            $this->error('Use slug OU --all.');
            return self::FAILURE;
        }

        $reports = $this->fetchReports($slug, $all);
        if (! $reports) {
            $this->error('Não foi possível obter o relatório.');
            return self::FAILURE;
        }

        $issues = [];
        foreach ($reports as $r) {
            $entityIssues = $this->collectIssues($r);
            if (! empty($entityIssues)) {
                $issues[] = ['entity' => $r['slug'] ?? 'unknown', 'items' => $entityIssues];
            }
        }

        if ($this->option('json')) {
            $this->line(json_encode(['issues' => $issues], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
        } else {
            if (empty($issues)) {
                $this->info('Sem pendências.');
            } else {
                foreach ($issues as $item) {
                    $this->info("Entidade: {$item['entity']}");
                    foreach ($item['items'] as $msg) {
                        $this->line("- {$msg}");
                    }
                    $this->newLine();
                }
            }
        }

        return ($this->option('ci') && ! empty($issues)) ? 1 : 0;
    }

    protected function fetchReports(?string $slug, bool $all): ?array
    {
        if ($slug) {
            Artisan::call('entity:status', ['slug' => $slug, '--json' => true]);
            $r = json_decode(Artisan::output(), true);
            return $r ? [$r] : null;
        }

        Artisan::call('entity:status', ['--all' => true, '--json' => true]);
        return json_decode(Artisan::output(), true) ?: null;
    }

    protected function collectIssues(array $report): array
    {
        $issues = [];
        foreach ($report['files'] ?? [] as $f) {
            if (($f['status_key'] ?? '') !== 'ok') {
                $issues[] = "Arquivo: {$f['label']} ({$f['status']})";
            }
        }
        foreach ($report['fields'] ?? [] as $f) {
            if (($f['migration'] ?? true) === false) $issues[] = "Campo {$f['field']}: falta Migration";
            if (($f['model_fillable'] ?? true) === false) $issues[] = "Campo {$f['field']}: falta Model";
            if (($f['resource'] ?? true) === false) $issues[] = "Campo {$f['field']}: falta Resource";
            if (($f['request'] ?? true) === false) $issues[] = "Campo {$f['field']}: falta Request";
        }
        foreach ($report['relations'] ?? [] as $r) {
            if (($r['migration_fk'] ?? true) === false) $issues[] = "Relação {$r['field']}: falta FK na migration";
            if (($r['model_method'] ?? true) === false) $issues[] = "Relação {$r['field']}: falta método no model";
        }
        return $issues;
    }
}
