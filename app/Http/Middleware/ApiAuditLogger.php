<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class ApiAuditLogger
{
    public function handle(Request $request, Closure $next)
    {
        $requestId = (string) Str::uuid();
        $start = microtime(true);

        $body = $this->sanitize($request->all());
        Log::info('[API] Request', [
            'request_id' => $requestId,
            'method' => $request->getMethod(),
            'path' => $request->path(),
            'query' => $request->query(),
            'body' => $body,
            'ip' => $request->ip(),
            'user_id' => optional($request->user())->id,
        ]);

        $response = $next($request);

        $durationMs = (int) ((microtime(true) - $start) * 1000);
        $status = $response->getStatusCode();
        $payload = null;
        if ($status >= 400) {
            try {
                $payload = json_decode($response->getContent(), true);
            } catch (\Throwable $e) {
                $payload = null;
            }
        }

        Log::info('[API] Response', [
            'request_id' => $requestId,
            'status' => $status,
            'duration_ms' => $durationMs,
            'error_payload' => $payload,
        ]);

        $response->headers->set('X-Request-Id', $requestId);

        return $response;
    }

    private function sanitize(array $data): array
    {
        $keysToRedact = ['password', 'password_confirmation'];
        $masked = $data;
        foreach ($keysToRedact as $k) {
            if (array_key_exists($k, $masked)) {
                $masked[$k] = '[redacted]';
            }
        }
        // Deep keys (nested arrays)
        foreach (['user', 'unit', 'business'] as $root) {
            if (isset($masked[$root]) && is_array($masked[$root])) {
                foreach ($keysToRedact as $k) {
                    if (array_key_exists($k, $masked[$root])) {
                        $masked[$root][$k] = '[redacted]';
                    }
                }
                if (array_key_exists('email', $masked[$root])) {
                    $masked[$root]['email'] = $this->maskEmail($masked[$root]['email']);
                }
            }
        }
        if (isset($masked['email'])) {
            $masked['email'] = $this->maskEmail($masked['email']);
        }

        return $masked;
    }

    private function maskEmail($email): string
    {
        if (! is_string($email)) {
            return '[redacted]';
        }
        $parts = explode('@', $email);
        if (count($parts) !== 2) {
            return '[redacted]';
        }
        $name = $parts[0];
        $domain = $parts[1];
        $visible = substr($name, 0, 2);

        return $visible.str_repeat('*', max(strlen($name) - 2, 0)).'@'.$domain;
    }
}
