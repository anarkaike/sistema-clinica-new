<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\File;

class EntityReport extends Command
{
    protected $signature = 'entity:report {slug?} {--all} {--issues} {--output=}';

    protected $description = 'Gera relatório HTML do entity:status (suporta --all).';

    public function handle(): int
    {
        $slug = $this->argument('slug');
        $all = $this->option('all');
        if (! $slug && ! $all) {
            $this->error('Informe o slug ou use --all.');
            return self::FAILURE;
        }
        if ($slug && $all) {
            $this->error('Use slug OU --all.');
            return self::FAILURE;
        }

        $params = ['--html' => true];
        if ($this->option('issues')) {
            $params['--issues'] = true;
        }
        if ($all) {
            $params['--all'] = true;
        } else {
            $params['slug'] = $slug;
        }

        Artisan::call('entity:status', $params);
        $html = Artisan::output();

        $output = $this->option('output');
        if ($output) {
            $dir = dirname($output);
            if (! File::exists($dir)) {
                File::makeDirectory($dir, 0755, true);
            }
            File::put($output, $html);
            $this->info("Relatório salvo em {$output}");
        } else {
            $this->line($html);
        }

        return self::SUCCESS;
    }
}
