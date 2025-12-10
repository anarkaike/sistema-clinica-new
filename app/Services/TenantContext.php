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
        $id = (int) $request->get('business_id');
        if ($id) return new self($id);

        $header = (int) $request->header('X-Business-Id');
        if ($header) return new self($header);

        $host = $request->getHost();
        if ($host) {
            $biz = \App\Models\Business::query()->where('domain', $host)->first();
            if ($biz && (int)$biz->business_id) {
                return new self((int)$biz->business_id);
            }
            $parts = explode('.', $host);
            if (count($parts) > 2) {
                $sub = $parts[0];
                $biz = \App\Models\Business::query()->where('slug', $sub)->first();
                if ($biz && (int)$biz->business_id) {
                    return new self((int)$biz->business_id);
                }
            }
        }

        $user = $request->user();
        if ($user) {
            $membership = $user->memberships()->orderBy('created_at', 'desc')->first();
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
