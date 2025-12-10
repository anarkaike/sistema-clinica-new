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
        $userPref = $this->userPreferredLocale($request);
        if ($userPref) {
            return $this->toBackendLocale($userPref);
        }
        $businessPref = $this->businessLocale($request);
        if ($businessPref) {
            return $this->toBackendLocale($businessPref);
        }
        $accept = (string) $request->header('Accept-Language', '');
        if ($accept) {
            $code = substr($accept, 0, 5);
            return $this->toBackendLocale($code);
        }
        return config('app.locale');
    }

    private function userPreferredLocale(Request $request): ?string
    {
        try {
            if (method_exists($request, 'user') && $request->user()) {
                $pref = (string)($request->user()->preferred_locale ?? '');
                if ($pref) return $pref;
            }
        } catch (\Throwable $e) {}
        $sessionUser = $request->session()->get('user');
        if (is_array($sessionUser) && is_string($sessionUser['preferred_locale'] ?? null)) {
            return $sessionUser['preferred_locale'];
        }
        return null;
    }

    private function businessLocale(Request $request): ?string
    {
        try {
            $bizId = $request->session()->get('business_id');
            if ($bizId) {
                $row = \Illuminate\Support\Facades\DB::table('businesses')->select('locale')->where('business_id', $bizId)->first();
                $loc = $row?->locale ?? null;
                if (is_string($loc) && $loc !== '') return $loc;
            }
        } catch (\Throwable $e) {}
        return null;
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
