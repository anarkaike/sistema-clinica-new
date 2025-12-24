<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\AnamnesisAnswerRequest;
use App\Http\Requests\SyncAnamnesisAnswersRequest;
use App\Models\AnamnesisAnswer;
use Illuminate\Support\Carbon;

class AnamnesisAnswerController extends ResourceController
{
    use SyncableController;

    protected $model = AnamnesisAnswer::class;

    protected $request = AnamnesisAnswerRequest::class;

    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted'];
    }

    public function sync(SyncAnamnesisAnswersRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) ? array_map('intval', $validated['exclude_ids']) : [];

        return $this->performSync(AnamnesisAnswer::class, $businessId, $since, $excludeIds, ['anamnesis_answers.anamnesis_answer_id as id', 'anamnesis_answers.deleted_at'], \App\Http\Resources\AnamnesisAnswerResource::class);
    }
}
