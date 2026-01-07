<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Artisan;

class EntityPlaybook extends Command
{
    protected $signature = 'entity:playbook {slug} {--md}';

    protected $description = 'Gera guia de ação com base nas pendências/sugestões do entity:status.';

    public function handle(): int
    {
        $slug = $this->argument('slug');
        Artisan::call('entity:status', ['slug' => $slug, '--json' => true, '--issues' => true]);
        $report = json_decode(Artisan::output(), true);
        if (! is_array($report)) {
            $this->error('Não foi possível obter o status.');
            return self::FAILURE;
        }

        $lines = [];
        $lines[] = "# Playbook: {$report['entity']} ({$report['slug']})";
        $sum = $report['summary'] ?? ['ok' => 0, 'issues' => 0, 'missing' => 0];
        $lines[] = "- Resumo: OK {$sum['ok']}, Questões {$sum['issues']}, Ausentes {$sum['missing']}";
        $lines[] = "";
        $lines[] = "## Pendências de arquivos";
        foreach ($report['files'] ?? [] as $f) {
            if (($f['status_key'] ?? '') === 'ok') {
                continue;
            }
            $lines[] = "- {$f['label']} ({$f['segment']}): {$f['status']} — {$f['notes']} — {$f['path']}";
        }
        $lines[] = "";
        $lines[] = "## Pendências de campos";
        foreach ($report['fields'] ?? [] as $f) {
            if (
                ($f['migration'] ?? true) &&
                ($f['model_fillable'] ?? true) &&
                ($f['resource'] ?? true) &&
                ($f['request'] ?? true)
            ) {
                continue;
            }
            $lines[] = "- {$f['field']}: Migration ".($f['migration'] ? 'OK' : 'Falta').", Model ".($f['model_fillable'] ? 'OK' : 'Falta').", Resource ".($f['resource'] ? 'OK' : 'Falta').", Request ".($f['request'] ? 'OK' : 'Falta');
        }
        $lines[] = "";
        $lines[] = "## Pendências de relações";
        foreach ($report['relations'] ?? [] as $r) {
            if (($r['migration_fk'] ?? true) && ($r['model_method'] ?? true)) {
                continue;
            }
            $lines[] = "- {$r['field']}: FK ".($r['migration_fk'] ? 'OK' : 'Falta').", Model ".($r['model_method'] ? 'OK' : 'Falta');
        }
        $lines[] = "";
        $lines[] = "## Sugestões";
        foreach ($report['suggestions'] ?? [] as $s) {
            $lines[] = "- {$s}";
        }

        $text = implode("\n", $lines);
        if ($this->option('md')) {
            $this->line($text);
        } else {
            $this->line(strip_tags($text));
        }

        return self::SUCCESS;
    }
}
