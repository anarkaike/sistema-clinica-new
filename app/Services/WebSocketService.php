<?php

namespace App\Services;

use App\Models\Appointment;
use App\Models\UserPatient;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;

class WebSocketService
{
    /**
     * Broadcast appointment updates to relevant users
     */
    public static function broadcastAppointmentUpdate(Appointment $appointment, string $action = 'updated'): void
    {
        $payload = [
            'type' => 'appointment_update',
            'action' => $action,
            'data' => [
                'id' => $appointment->appointment_id,
                'patient_id' => $appointment->user_patient_id,
                'service_id' => $appointment->service_id,
                'start_time' => $appointment->start_time->toISOString(),
                'end_time' => $appointment->end_time->toISOString(),
                'status' => $appointment->status_lookup_id,
                'business_id' => $appointment->business_id,
            ],
            'timestamp' => now()->toISOString()
        ];

        // Broadcast to business channel
        self::broadcastToBusiness($appointment->business_id, $payload);

        // Broadcast to specific patient channel
        self::broadcastToPatient($appointment->user_patient_id, $payload);

        // Broadcast to assigned user channel
        if ($appointment->user_id) {
            self::broadcastToUser($appointment->user_id, $payload);
        }
    }

    /**
     * Broadcast patient updates
     */
    public static function broadcastPatientUpdate(UserPatient $patient, string $action = 'updated'): void
    {
        $payload = [
            'type' => 'patient_update',
            'action' => $action,
            'data' => [
                'id' => $patient->user_patient_id,
                'user_id' => $patient->user_id,
                'updated_at' => $patient->updated_at->toISOString(),
            ],
            'timestamp' => now()->toISOString()
        ];

        // Get all businesses for this patient
        $businesses = self::getPatientBusinesses($patient->user_id);

        foreach ($businesses as $businessId) {
            self::broadcastToBusiness($businessId, $payload);
        }

        self::broadcastToPatient($patient->user_patient_id, $payload);
    }

    /**
     * Send Server-Sent Event for dashboard updates
     */
    public static function sendDashboardUpdate(int $businessId, array $stats): void
    {
        $payload = [
            'type' => 'dashboard_update',
            'data' => $stats,
            'timestamp' => now()->toISOString()
        ];

        self::broadcastToBusiness($businessId, $payload);
    }

    /**
     * Broadcast to business channel
     */
    private static function broadcastToBusiness(int $businessId, array $payload): void
    {
        $channel = "business.{$businessId}";

        // Store in cache for SSE
        Cache::put("sse:{$channel}:" . time(), $payload, 60);

        // Log for debugging
        Log::info("WebSocket broadcast to {$channel}", $payload);

        // Here you would integrate with your WebSocket server
        // Examples: Pusher, Socket.io, custom WebSocket server
        if (app()->bound('pusher')) {
            app('pusher')->trigger($channel, 'update', $payload);
        }
    }

    /**
     * Broadcast to patient channel
     */
    private static function broadcastToPatient(int $patientId, array $payload): void
    {
        $channel = "patient.{$patientId}";

        Cache::put("sse:{$channel}:" . time(), $payload, 60);

        Log::info("WebSocket broadcast to {$channel}", $payload);

        if (app()->bound('pusher')) {
            app('pusher')->trigger($channel, 'update', $payload);
        }
    }

    /**
     * Broadcast to user channel
     */
    private static function broadcastToUser(int $userId, array $payload): void
    {
        $channel = "user.{$userId}";

        Cache::put("sse:{$channel}:" . time(), $payload, 60);

        Log::info("WebSocket broadcast to {$channel}", $payload);

        if (app()->bound('pusher')) {
            app('pusher')->trigger($channel, 'update', $payload);
        }
    }

    /**
     * Get all businesses for a patient
     */
    private static function getPatientBusinesses(int $userId): array
    {
        return Cache::remember("user_businesses:{$userId}", 3600, function () use ($userId) {
            return \DB::table('memberships')
                ->where('user_id', $userId)
                ->pluck('business_id')
                ->toArray();
        });
    }

    /**
     * Get recent events for SSE
     */
    public static function getRecentEvents(string $channel, int $since = 0): array
    {
        $events = [];
        $now = time();

        // Get events from last 60 seconds
        for ($timestamp = $since; $timestamp <= $now; $timestamp++) {
            $event = Cache::get("sse:{$channel}:{$timestamp}");
            if ($event) {
                $events[] = $event;
            }
        }

        return $events;
    }

    /**
     * Clean up old SSE events
     */
    public static function cleanupOldEvents(): void
    {
        $cutoff = time() - 120; // Keep only last 2 minutes

        // This would be run by a scheduled job
        $keys = Cache::getRedis()?->keys('sse:*');

        if ($keys) {
            foreach ($keys as $key) {
                $parts = explode(':', $key);
                $timestamp = end($parts);

                if ($timestamp < $cutoff) {
                    Cache::forget($key);
                }
            }
        }
    }
}
