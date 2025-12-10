<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class LocaleMiddleware
{
    public function handle(Request $request, Closure $next)
    {
        $locale = $this->resolveLocale($request);
        app()->setLocale($locale);
        try { session(['locale' => $this->toFrontendLocale($locale)]); } catch (\Throwable $e) {}
        return $next($request);
    }

    private function resolveLocale(Request $request): string
    {
        $fromSession = $request->session()->get('locale');
        if (is_string($fromSession) && $fromSession !== '') {
            return $this->toBackendLocale($fromSession);
        }
        $accept = (string) $request->header('Accept-Language', '');
        if ($accept) {
            $code = substr($accept, 0, 5);
            return $this->toBackendLocale($code);
        }
        return config('app.locale');
    }

    private function toBackendLocale(string $code): string
    {
        $map = [
            'pt-BR' => 'pt_BR',
            'en-US' => 'en',
            'en' => 'en',
            'pt_BR' => 'pt_BR',
        ];
        return $map[$code] ?? config('app.locale');
    }

    private function toFrontendLocale(string $code): string
    {
        $map = [
            'pt_BR' => 'pt-BR',
            'en' => 'en-US',
        ];
        return $map[$code] ?? 'en-US';
    }
}

