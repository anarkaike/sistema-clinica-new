<?php

namespace App\Http\Controllers\Api\Integrations;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use App\Services\Integrations\EvolutionApi;
use App\Http\Requests\Integrations\Evolution\Group\GroupParticipantsRequest;
use App\Http\Requests\Integrations\Evolution\Group\GroupFetchAllRequest;
use App\Http\Requests\Integrations\Evolution\Group\GroupUpdateParticipantRequest;
use App\Http\Requests\Integrations\Evolution\Group\GroupUpdateSettingRequest;
use App\Http\Requests\Integrations\Evolution\Group\GroupLeaveRequest;
use App\Http\Requests\Integrations\Evolution\Group\GroupUpdatePictureRequest;
use App\Http\Requests\Integrations\Evolution\Group\GroupUpdateSubjectRequest;
use App\Http\Requests\Integrations\Evolution\Group\GroupUpdateDescriptionRequest;
use App\Http\Requests\Integrations\Evolution\Group\GroupInviteCodeRequest;
use App\Http\Requests\Integrations\Evolution\Group\GroupRevokeInviteCodeRequest;
use App\Http\Requests\Integrations\Evolution\Group\GroupSendInviteRequest;
use App\Http\Requests\Integrations\Evolution\Group\GroupInviteInfoRequest;
use App\Http\Requests\Integrations\Evolution\Group\GroupFindGroupInfosRequest;

class EvolutionGroupController extends Controller
{
    public function fetchAll(GroupFetchAllRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $query = $request->only(['getParticipants']);
        $api = new EvolutionApi($businessId);
        return response()->json($api->groupFetchAllGroups($instance, $query));
    }

    public function participants(GroupParticipantsRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $query = $request->only(['groupJid']);
        $api = new EvolutionApi($businessId);
        return response()->json($api->groupParticipants($instance, $query));
    }

    public function updateParticipant(GroupUpdateParticipantRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $query = $request->only(['groupJid']);
        $body = $request->only(['action', 'participants']);
        $api = new EvolutionApi($businessId);
        return response()->json($api->groupUpdateParticipant($instance, $body, $query));
    }

    public function updateSetting(GroupUpdateSettingRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $query = $request->only(['groupJid']);
        $body = $request->only(['action']);
        $api = new EvolutionApi($businessId);
        return response()->json($api->groupUpdateSetting($instance, $body, $query));
    }

    public function leave(GroupLeaveRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $query = $request->only(['groupJid']);
        $api = new EvolutionApi($businessId);
        return response()->json($api->groupLeaveGroup($instance, $query));
    }

    public function updatePicture(GroupUpdatePictureRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $query = $request->only(['groupJid']);
        $body = $request->only(['image']);
        $api = new EvolutionApi($businessId);
        return response()->json($api->groupUpdateGroupPicture($instance, $body, $query));
    }

    public function updateSubject(GroupUpdateSubjectRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $query = $request->only(['groupJid']);
        $body = $request->only(['subject']);
        $api = new EvolutionApi($businessId);
        return response()->json($api->groupUpdateGroupSubject($instance, $body, $query));
    }

    public function updateDescription(GroupUpdateDescriptionRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $query = $request->only(['groupJid']);
        $body = $request->only(['description']);
        $api = new EvolutionApi($businessId);
        return response()->json($api->groupUpdateGroupDescription($instance, $body, $query));
    }

    public function inviteCode(GroupInviteCodeRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $query = $request->only(['groupJid']);
        $api = new EvolutionApi($businessId);
        return response()->json($api->groupInviteCode($instance, $query));
    }

    public function revokeInviteCode(GroupRevokeInviteCodeRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $query = $request->only(['groupJid']);
        $api = new EvolutionApi($businessId);
        return response()->json($api->groupRevokeInviteCode($instance, $query));
    }

    public function sendInvite(GroupSendInviteRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $request->only(['groupJid', 'description', 'numbers']);
        return response()->json($api->groupSendInvite($instance, $body));
    }

    public function inviteInfo(GroupInviteInfoRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $query = $request->only(['inviteCode']);
        $api = new EvolutionApi($businessId);
        return response()->json($api->groupInviteInfo($instance, $query));
    }

    public function findGroupInfos(GroupFindGroupInfosRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $query = $request->only(['groupJid']);
        $api = new EvolutionApi($businessId);
        return response()->json($api->groupFindGroupInfos($instance, $query));
    }
}
