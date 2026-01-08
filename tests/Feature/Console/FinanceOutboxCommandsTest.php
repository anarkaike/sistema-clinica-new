<?php

namespace Tests\Feature\Console;

use App\Domain\Finance\Events\SaleRegistered;
use App\Models\FinanceEventOutbox;
use App\Services\Telemetry\InsightsRecorder;
use Tests\Concerns\RefreshesPostgresDatabase;
use Mockery;
use Tests\TestCase;

class FinanceOutboxCommandsTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function tearDown(): void
    {
        Mockery::close();
        parent::tearDown();
    }

    public function test_finance_outbox_process_command_runs_dispatcher(): void
    {
        $event = FinanceEventOutbox::factory()->create([
            'event_type' => SaleRegistered::class,
            'payload' => ['sale_id' => 123],
            'status' => 'pending',
            'available_at' => now()->subMinute(),
        ]);

        $recorder = Mockery::mock(InsightsRecorder::class);
        $recorder->shouldReceive('record')->once();
        $this->app->instance(InsightsRecorder::class, $recorder);

        $this->artisan('finance:outbox:process')
            ->expectsOutput('Finance outbox dispatcher executed.')
            ->assertExitCode(0);

        $this->assertEquals('processed', $event->fresh()->status);
    }

    public function test_finance_outbox_requeue_command_requeues_failed_events(): void
    {
        $event = FinanceEventOutbox::factory()->create([
            'status' => 'failed',
            'available_at' => now()->subMinutes(5),
            'processed_at' => now()->subMinutes(5),
            'last_error' => 'transport error',
        ]);

        $this->artisan('finance:outbox:requeue', [
            '--all' => true,
            '--only' => 'failed',
        ])
            ->expectsOutput('Requeued 1 failed event(s).')
            ->assertExitCode(0);

        $fresh = $event->fresh();
        $this->assertEquals('pending', $fresh->status);
        $this->assertNotNull($fresh->available_at);
        $this->assertNull($fresh->processed_at);
        $this->assertNull($fresh->last_error);
    }
}
