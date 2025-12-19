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
        if ($id) {
            return new self($id);
        }

        $header = (int) $request->header('X-Business-Id');
        if ($header) {
            return new self($header);
        }

        $user = $request->user();
        if ($user) {
            $membership = $user->memberships()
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
