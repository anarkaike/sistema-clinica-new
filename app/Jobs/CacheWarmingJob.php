<?php

namespace App\Jobs;

use App\Services\QueryOptimizationService;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;

class CacheWarmingJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $tries = 3;
    public array $backoff = [30, 60, 120];

    /**
     * Create a new job instance.
     */
    public function __construct(
        public int $businessId,
        public array $options = []
    ) {
        $this->onQueue('cache-warming');
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        try {
            QueryOptimizationService::warmBusinessCache($this->businessId);
            QueryOptimizationService::warmGlobalCache();

            // Log successful warming
            \Log::info("Cache warming completed for business {$this->businessId}");

        } catch (\Exception $e) {
            \Log::error("Cache warming failed for business {$this->businessId}: " . $e->getMessage());
            throw $e;
        }
    }

    /**
     * Handle job failure
     */
    public function failed(\Throwable $exception): void
    {
        \Log::error("Cache warming job failed for business {$this->businessId}: " . $exception->getMessage());
    }
}
