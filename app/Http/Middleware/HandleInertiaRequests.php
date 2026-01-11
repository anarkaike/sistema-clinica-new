<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;
use Closure;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    public function handle(Request $request, Closure $next)
    {
        $response = parent::handle($request, $next);

        if ($response instanceof \Illuminate\Http\Response || $response instanceof \Illuminate\Http\JsonResponse) {
            $response->headers->add([
                'Cache-Control' => 'no-store, no-cache, must-revalidate, max-age=0',
                'Pragma' => 'no-cache',
                'Expires' => 'Sat, 01 Jan 2000 00:00:00 GMT',
            ]);
        }

        return $response;
    }

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $branding = null;
        try {
            $tenant = \App\Services\TenantContext::fromRequest($request);
            $businessId = $tenant->businessId();

            if ($businessId) {
                // Otimização: Cachear branding em sessão para evitar query em toda página
                $cachedBranding = $request->session()->get('cached_branding');
                $cachedBrandingId = $request->session()->get('cached_branding_id');

                // Só busca se não tem cache ou mudou de business
                if (!$cachedBranding || $cachedBrandingId !== $businessId) {
                    $business = \App\Models\Business::select('name', 'slug', 'images', 'colors')
                        ->find($businessId);

                    if ($business) {
                        $branding = [
                            'name' => $business->name,
                            'slug' => $business->slug,
                            'logo' => $business->images['logo'] ?? null,
                            'colors' => $business->colors ?? [],
                        ];
                        $request->session()->put('cached_branding', $branding);
                        $request->session()->put('cached_branding_id', $businessId);
                    }
                } else {
                    $branding = $cachedBranding;
                }
            }
        } catch (\Throwable $e) {
            // Silently fail to avoid breaking the app if tenant resolution fails
        }

        $user = $request->session()->get('user');

        // Inject current business context into user object if available
        if ($user && $branding && isset($businessId) && $businessId) {
            // Ensure user is array
            if (is_object($user)) {
                $user->business_id = $businessId;
            } elseif (is_array($user)) {
                $user['business_id'] = $businessId;
            }
        }

        return [
            ...parent::share($request),
            'locale' => $request->session()->get('locale') ?? 'en-US',
            'auth' => [
                'user' => $user,
                'token' => $request->session()->get('token'),
                'expiresAt' => $request->session()->get('expires_at'),
            ],
            'branding' => $branding,
        ];
    }
}
