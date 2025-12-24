<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\MembershipRequest;
use App\Http\Requests\SyncMembershipsRequest;
use App\Models\Membership;
use App\Repositories\Contracts\MembershipRepositoryInterface;
use Illuminate\Support\Carbon;

class MembershipController extends ResourceController
{
    use SyncableController;

    public function __construct(
        protected MembershipRepositoryInterface $repository
    ) {
        parent::__construct();
    }

    protected $model = Membership::class;

    protected $request = MembershipRequest::class;

    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted'];
    }

    public function sync(SyncMembershipsRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        return $this->performSync(Membership::class, $businessId, $since, $excludeIds, ['memberships.membership_id as id', 'memberships.deleted_at'], \App\Http\Resources\MembershipResource::class);
    }
}
