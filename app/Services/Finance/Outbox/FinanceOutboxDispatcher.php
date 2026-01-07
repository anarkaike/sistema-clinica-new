<?php

namespace App\Services\Finance\Outbox;

use App\Models\FinanceEventOutbox;
use App\Services\Finance\Outbox\Contracts\OutboxHandler;
use Illuminate\Contracts\Container\Container;
use Illuminate\Support\Arr;
use RuntimeException;

// 📘 Docs: docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/finance-outbox.md
class FinanceOutboxDispatcher
{
    public function __construct(private readonly Container $container)
    {
    }

    public function dispatch(FinanceEventOutbox $event): void
    {
        $handlerClass = $this->resolveHandlerClass($event->event_type);

        /** @var OutboxHandler $handler */
        $handler = $this->container->make($handlerClass);
        $handler->handle($event);
    }

    protected function resolveHandlerClass(string $eventType): string
    {
        $handlers = config('finance.outbox.handlers', []);
        $handlerClass = Arr::get($handlers, $eventType, Arr::get($handlers, '*'));

        if (! $handlerClass) {
            throw new RuntimeException("Finance outbox handler not configured for {$eventType}");
        }

        return $handlerClass;
    }
}
