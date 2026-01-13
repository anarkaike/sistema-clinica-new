<?php

namespace Tests\Unit\Jobs;

use App\Jobs\ProcessFinanceOutboxJob;
use App\Models\FinanceEventOutbox;
use App\Services\Finance\Outbox\FinanceOutboxDispatcher;
use App\Services\Telemetry\InsightsRecorder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Bus;
use Mockery;
use RuntimeException;
use Tests\TestCase;

class ProcessFinanceOutboxJobTest extends TestCase
{
    use RefreshDatabase;

    protected function tearDown(): void
    {
        Mockery::close();
        parent::tearDown();
    }

    public function test_handle_processes_ready_events(): void
    {
        $event = FinanceEventOutbox::factory()->create([
            'status' => 'pending',
            'available_at' => now()->subMinute(),
        ]);

        $dispatcher = Mockery::mock(FinanceOutboxDispatcher::class);
        $dispatcher->shouldReceive('dispatch')
            ->once()
            ->with(Mockery::on(fn ($payload) => $payload->getKey() === $event->getKey()));

        $recorder = Mockery::mock(InsightsRecorder::class);
        $recorder->shouldReceive('record')->once();

        $job = new ProcessFinanceOutboxJob();
        $job->handle($dispatcher, $recorder);

        $this->assertEquals('processed', $event->fresh()->status);
        $this->assertNotNull($event->fresh()->processed_at);
    }

    public function test_handle_marks_failed_when_handler_throws(): void
    {
        $event = FinanceEventOutbox::factory()->create([
            'status' => 'pending',
            'available_at' => now()->subMinute(),
        ]);

        // Criar um fake dispatcher que estende a classe real
        $dispatcher = new class extends \App\Services\Finance\Outbox\FinanceOutboxDispatcher {
            public function __construct() {
                // Não chamar parent::__construct() para evitar dependências
            }

            public function dispatch(\App\Models\FinanceEventOutbox $event): void {
                throw new RuntimeException('boom');
            }
        };

        // Criar um fake recorder que estende a classe real
        $recorder = new class extends \App\Services\Telemetry\InsightsRecorder {
            public function __construct() {
                // Não chamar parent::__construct()
            }

            public function record(string $source, string $type, string $severity, string $message, array $metadata = []): void {
                // no-op
            }
        };

        $job = new ProcessFinanceOutboxJob();
        $job->handle($dispatcher, $recorder);

        // Forçar refresh do banco para pegar a atualização
        $event = FinanceEventOutbox::find($event->getKey());
        $this->assertEquals('failed', $event->status, 'Event status should be failed after exception');
        $this->assertNotNull($event->last_error, 'Event should have error message');
        $this->assertStringContainsString('boom', $event->last_error, 'Error message should contain exception text');
    }

    public function test_handle_dispatches_follow_up_job_when_events_remain(): void
    {
        FinanceEventOutbox::factory()->count(2)->create([
            'status' => 'pending',
            'available_at' => now()->subMinute(),
        ]);

        $dispatcher = Mockery::mock(FinanceOutboxDispatcher::class);
        $dispatcher->shouldReceive('dispatch')->once();

        $recorder = Mockery::mock(InsightsRecorder::class);
        $recorder->shouldReceive('record')->once();

        $job = new class(1) extends ProcessFinanceOutboxJob {
            public bool $dispatchedNext = false;

            protected function remainingCount(): int
            {
                return 1;
            }

            protected function dispatchNextBatch(): void
            {
                $this->dispatchedNext = true;
            }
        };
        $job->handle($dispatcher, $recorder);

        $reflection = new \ReflectionClass($job);
        $property = $reflection->getProperty('dispatchedNext');
        $property->setAccessible(true);

        $this->assertTrue($property->getValue($job));
    }
}
