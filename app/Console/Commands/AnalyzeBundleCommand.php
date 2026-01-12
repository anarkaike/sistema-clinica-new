<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;

class AnalyzeBundleCommand extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'bundle:analyze
                            {--output=report : Output format (report|json|summary)}
                            {--threshold=500 : Size threshold in KB for large chunks}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Analyze frontend bundle for optimization opportunities';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('🔍 Analyzing frontend bundle...');

        try {
            // Check if node_modules exists
            if (!File::exists(base_path('node_modules'))) {
                $this->error('❌ node_modules not found. Run `npm install` first.');
                return 1;
            }

            // Check if manifest exists
            $manifestPath = public_path('build/manifest.json');
            if (!File::exists($manifestPath)) {
                $this->warn('⚠️  Build manifest not found. Running build first...');
                $this->call('bundle:build');
            }

            // Run analysis
            $this->analyzeBundle();

            $this->info('✅ Bundle analysis completed!');

        } catch (\Exception $e) {
            $this->error('❌ Analysis failed: ' . $e->getMessage());
            return 1;
        }

        return 0;
    }

    private function analyzeBundle()
    {
        $output = $this->option('output');
        $threshold = $this->option('threshold');

        // Run bundle analysis script
        $scriptPath = base_path('scripts/analyze-bundle.js');

        if (!File::exists($scriptPath)) {
            $this->error('❌ Bundle analysis script not found.');
            return;
        }

        $this->info('📊 Running bundle analysis...');

        $command = "node {$scriptPath}";
        $result = shell_exec($command);

        if ($output === 'json') {
            $this->line($result);
        } elseif ($output === 'summary') {
            $this->displaySummary($result);
        } else {
            $this->displayReport($result);
        }
    }

    private function displayReport($result)
    {
        $this->info('📋 Bundle Analysis Report');
        $this->newLine();

        // Parse the JSON result if available
        $reportPath = base_path('bundle-analysis-report.json');
        if (File::exists($reportPath)) {
            $report = json_decode(File::get($reportPath), true);

            $this->displaySummarySection($report);
            $this->displayRecommendations($report);
            $this->displayLargeChunks($report);
        }

        // Display markdown summary if available
        $summaryPath = base_path('bundle-analysis-summary.md');
        if (File::exists($summaryPath)) {
            $this->newLine();
            $this->info('📄 Detailed summary saved to: bundle-analysis-summary.md');
        }
    }

    private function displaySummary($result)
    {
        $reportPath = base_path('bundle-analysis-report.json');
        if (!File::exists($reportPath)) {
            $this->error('❌ Analysis report not found.');
            return;
        }

        $report = json_decode(File::get($reportPath), true);
        $this->displaySummarySection($report);
    }

    private function displaySummarySection($report)
    {
        $summary = $report['summary'];

        $this->info('📊 Summary');
        $this->table(
            ['Metric', 'Value'],
            [
                ['Total Size', $summary['totalSizeMB'] . ' MB'],
                ['Chunks', $summary['chunkCount']],
                ['Large Modules', $summary['largeModulesCount']],
                ['Optimizations', $summary['optimizationCount']],
            ]
        );

        // Size indicator
        $sizeMB = floatval($summary['totalSizeMB']);
        if ($sizeMB > 5) {
            $this->error('🚨 Bundle size is large (>5MB)');
        } elseif ($sizeMB > 3) {
            $this->warn('⚠️  Bundle size is moderate (>3MB)');
        } else {
            $this->info('✅ Bundle size is acceptable (<3MB)');
        }
    }

    private function displayRecommendations($report)
    {
        if (empty($report['recommendations'])) {
            $this->info('✅ No optimization recommendations');
            return;
        }

        $this->newLine();
        $this->info('🎯 Optimization Recommendations');

        foreach ($report['recommendations'] as $rec) {
            $priority = $rec['priority'];
            $icon = $priority === 'high' ? '🔴' : ($priority === 'medium' ? '🟠' : '🟡');

            $this->line("{$icon} **{$rec['message']}**");
            $this->line("   Action: {$rec['action']}");
            $this->newLine();
        }
    }

    private function displayLargeChunks($report)
    {
        $chunks = $report['details']['chunks'] ?? [];
        $threshold = $this->option('threshold') * 1024; // Convert KB to bytes

        $largeChunks = array_filter($chunks, function ($chunk) use ($threshold) {
            return $chunk['size'] > $threshold;
        });

        if (empty($largeChunks)) {
            return;
        }

        $this->newLine();
        $this->info('📦 Large Chunks (> ' . $this->option('threshold') . ' KB)');

        usort($largeChunks, function ($a, $b) {
            return $b['size'] - $a['size'];
        });

        $tableData = [];
        foreach ($largeChunks as $chunk) {
            $tableData[] = [
                $chunk['name'],
                $chunk['sizeKB'] . ' KB',
                $chunk['isEntry'] ? 'Yes' : 'No'
            ];
        }

        $this->table(['Chunk', 'Size', 'Entry'], $tableData);
    }
}
