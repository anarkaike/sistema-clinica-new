<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\WebSocketService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Response;

class SseController extends Controller
{
    /**
     * Stream real-time updates via Server-Sent Events
     */
    public function stream(Request $request)
    {
        $channel = $request->get('channel', 'global');
        $lastEventId = $request->header('Last-Event-ID', 0);

        // Set SSE headers
        $response = Response::stream(function () use ($channel, $lastEventId) {
            $startTime = time();
            $timeout = 300; // 5 minutes timeout

            while (time() - $startTime < $timeout) {
                // Get recent events
                $events = WebSocketService::getRecentEvents($channel, $lastEventId);

                foreach ($events as $event) {
                    $this->sendSseEvent($event);
                    $lastEventId = $event['timestamp'] ? strtotime($event['timestamp']) : time();
                }

                // Send heartbeat every 30 seconds
                if (time() % 30 === 0) {
                    $this->sendSseEvent([
                        'type' => 'heartbeat',
                        'timestamp' => now()->toISOString()
                    ]);
                }

                // Sleep to prevent overwhelming the client
                sleep(2);
            }
        }, 200, [
            'Content-Type' => 'text/event-stream',
            'Cache-Control' => 'no-cache',
            'Connection' => 'keep-alive',
            'X-Accel-Buffering' => 'no', // Disable nginx buffering
        ]);

        return $response;
    }

    /**
     * Send SSE event to client
     */
    private function sendSseEvent(array $data): void
    {
        $jsonData = json_encode($data);

        echo "id: " . ($data['timestamp'] ?? time()) . "\n";
        echo "event: " . ($data['type'] ?? 'message') . "\n";
        echo "data: {$jsonData}\n\n";

        // Flush output to send immediately
        if (ob_get_level()) {
            ob_flush();
        }
        flush();
    }

    /**
     * Stream dashboard updates for a specific business
     */
    public function dashboard(Request $request, int $businessId)
    {
        $channel = "business.{$businessId}";
        $lastEventId = $request->header('Last-Event-ID', 0);

        return Response::stream(function () use ($channel, $lastEventId, $businessId) {
            $startTime = time();
            $timeout = 300;

            // Send initial dashboard data
            $initialStats = \App\Services\QueryOptimizationService::getDashboardStats($businessId);
            $this->sendSseEvent([
                'type' => 'dashboard_initial',
                'data' => $initialStats,
                'timestamp' => now()->toISOString()
            ]);

            while (time() - $startTime < $timeout) {
                $events = WebSocketService::getRecentEvents($channel, $lastEventId);

                foreach ($events as $event) {
                    // Filter for dashboard-relevant events only
                    if ($this->isDashboardRelevant($event)) {
                        $this->sendSseEvent($event);
                        $lastEventId = $event['timestamp'] ? strtotime($event['timestamp']) : time();
                    }
                }

                // Send periodic dashboard updates
                if (time() % 60 === 0) { // Every minute
                    $stats = \App\Services\QueryOptimizationService::getDashboardStats($businessId);
                    $this->sendSseEvent([
                        'type' => 'dashboard_update',
                        'data' => $stats,
                        'timestamp' => now()->toISOString()
                    ]);
                }

                sleep(3);
            }
        }, 200, [
            'Content-Type' => 'text/event-stream',
            'Cache-Control' => 'no-cache',
            'Connection' => 'keep-alive',
            'X-Accel-Buffering' => 'no',
        ]);
    }

    /**
     * Check if event is relevant for dashboard
     */
    private function isDashboardRelevant(array $event): bool
    {
        $relevantTypes = [
            'appointment_update',
            'patient_update',
            'dashboard_update',
            'dashboard_initial'
        ];

        return in_array($event['type'] ?? '', $relevantTypes);
    }

    /**
     * Stream appointments updates
     */
    public function appointments(Request $request, int $businessId)
    {
        $channel = "business.{$businessId}";
        $lastEventId = $request->header('Last-Event-ID', 0);

        return Response::stream(function () use ($channel, $lastEventId) {
            $startTime = time();
            $timeout = 300;

            while (time() - $startTime < $timeout) {
                $events = WebSocketService::getRecentEvents($channel, $lastEventId);

                foreach ($events as $event) {
                    // Filter for appointment events only
                    if (($event['type'] ?? '') === 'appointment_update') {
                        $this->sendSseEvent($event);
                        $lastEventId = $event['timestamp'] ? strtotime($event['timestamp']) : time();
                    }
                }

                sleep(2);
            }
        }, 200, [
            'Content-Type' => 'text/event-stream',
            'Cache-Control' => 'no-cache',
            'Connection' => 'keep-alive',
            'X-Accel-Buffering' => 'no',
        ]);
    }
}
