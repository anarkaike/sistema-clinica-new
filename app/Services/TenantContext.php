<?php

namespace App\Services;

use Illuminate\Http\Request;

class TenantContext
{
    protected ?int $businessId;

    public function __construct(?int $businessId)
    {
        $this->businessId = $businessId;
    }

    public static function fromRequest(Request $request): self
    {
        $user = $request->user();

        // 0. Tenta obter do header X-Business-Slug (enviado pelo frontend)
        $slugHeader = $request->header('X-Business-Slug');
        if ($slugHeader) {
            $business = \App\Models\Business::where('slug', $slugHeader)->first();
            if ($business) {
                $id = $business->business_id;
                // Valida se usuário tem acesso ao tenant (se autenticado)
                if ($user && ! $user->memberships()->notDeleted()->where('business_id', $id)->exists()) {
                    return new self(null);
                }

                return new self($id);
            }
        }

        // 1. Tenta obter business_id do input da request
        $id = (int) $request->get('business_id');
        if ($id) {
            // Valida se usuário tem acesso ao tenant (se autenticado)
            if ($user && ! $user->memberships()->notDeleted()->where('business_id', $id)->exists()) {
                return new self(null);
            }

            return new self($id);
        }

        // 2. Tenta obter do header X-Business-Id
        $header = (int) $request->header('X-Business-Id');
        if ($header) {
            // Valida se usuário tem acesso ao tenant (se autenticado)
            if ($user) {
                if (! app()->runningUnitTests()) {
                    \DB::reconnect();
                }
                if (! $user->memberships()->notDeleted()->where('business_id', $header)->exists()) {
                    return new self(null);
                }
            }

            return new self($header);
        }

        // 3. Tenta obter da sessão
        if ($request->hasSession()) {
            $sessionBusinessId = (int) $request->session()->get('business_id');
            if ($sessionBusinessId) {
                // Valida se usuário tem acesso ao tenant (se autenticado)
                if ($user && ! $user->memberships()->notDeleted()->where('business_id', $sessionBusinessId)->exists()) {
                    // Usuário não tem acesso a este tenant, limpa sessão e retorna null
                    $request->session()->forget('business_id');

                    return new self(null);
                }

                return new self($sessionBusinessId);
            }
        }

        // 4. Se usuário autenticado, usa primeira membership válida
        if ($user) {
            // Reconectar para evitar transações abortadas
            if (! app()->runningUnitTests()) {
                \DB::reconnect();
                // \Illuminate\Support\Facades\Log::info('TenantContext: Reconnected');
            } else {
                // Reconnect skipped in unit tests
            }

            $membership = $user->memberships()
                ->notDeleted()
                ->orderBy('created_at', 'desc')
                ->orderBy('membership_id', 'desc')
                ->first();

            if ($membership && (int) $membership->business_id) {
                return new self((int) $membership->business_id);
            }
        }

        return new self(null);
    }

    public function businessId(): ?int
    {
        return $this->businessId;
    }
}
