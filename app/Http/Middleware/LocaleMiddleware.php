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
        try {
            if (method_exists($request, 'hasSession') && $request->hasSession()) {
                $request->session()->put('locale', $this->toFrontendLocale($locale));
            }
        } catch (\Throwable $e) {
        }

        return $next($request);
    }

    private function resolveLocale(Request $request): string
    {
        try {
            if (method_exists($request, 'hasSession') && $request->hasSession()) {
                $fromSession = $request->session()->get('locale');
                if (is_string($fromSession) && $fromSession !== '') {
                    return $this->toBackendLocale($fromSession);
                }
            }
        } catch (\Throwable $e) {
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
                $pref = (string) ($request->user()->preferred_locale ?? '');
                if ($pref) {
                    return $pref;
                }
            }
        } catch (\Throwable $e) {
        }
        try {
            if (method_exists($request, 'hasSession') && $request->hasSession()) {
                $sessionUser = $request->session()->get('user');
                if (is_array($sessionUser) && is_string($sessionUser['preferred_locale'] ?? null)) {
                    return $sessionUser['preferred_locale'];
                }
            }
        } catch (\Throwable $e) {
        }

        return null;
    }

    private function businessLocale(Request $request): ?string
    {
        try {
            if (method_exists($request, 'hasSession') && $request->hasSession()) {
                $bizId = $request->session()->get('business_id');
                if ($bizId) {
                    $row = \Illuminate\Support\Facades\DB::table('businesses')->select('locale')->where('business_id', $bizId)->first();
                    $loc = $row?->locale ?? null;
                    if (is_string($loc) && $loc !== '') {
                        return $loc;
                    }
                }
            }
        } catch (\Throwable $e) {
        }

        return null;
    }

    private function toBackendLocale(string $code): string
    {
        $map = [
            'pt-BR' => 'pt_BR',
            'en-US' => 'en',
            'es-ES' => 'es_ES',
            'ja-JP' => 'ja_JP',
            'zh-CN' => 'zh_CN',
            'fr-FR' => 'fr_FR',
            'it-IT' => 'it_IT',
            'de-DE' => 'de_DE',
            'en' => 'en',
            'pt_BR' => 'pt_BR',
            'es_ES' => 'es_ES',
            'ja_JP' => 'ja_JP',
            'zh_CN' => 'zh_CN',
            'fr_FR' => 'fr_FR',
            'it_IT' => 'it_IT',
            'de_DE' => 'de_DE',
        ];

        return $map[$code] ?? config('app.locale');
    }

    private function toFrontendLocale(string $code): string
    {
        $map = [
            'pt_BR' => 'pt-BR',
            'en' => 'en-US',
            'es_ES' => 'es-ES',
            'ja_JP' => 'ja-JP',
            'zh_CN' => 'zh-CN',
            'fr_FR' => 'fr-FR',
            'it_IT' => 'it-IT',
            'de_DE' => 'de-DE',
        ];

        return $map[$code] ?? 'en-US';
    }
}
