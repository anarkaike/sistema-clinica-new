<?php

namespace App\Http\Controllers\Api\Integrations;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use App\Services\Integrations\EvolutionApi;

class EvolutionGroupController extends Controller
{
    public function fetchAll(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $query = $request->only(['getParticipants']);
        $api = new EvolutionApi($businessId);
        return response()->json($api->groupFetchAllGroups($instance, $query));
    }

    public function participants(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $query = $request->only(['groupJid']);
        $api = new EvolutionApi($businessId);
        return response()->json($api->groupParticipants($instance, $query));
    }

    public function updateParticipant(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $query = $request->only(['groupJid']);
        $body = $request->only(['action', 'participants']);
        $api = new EvolutionApi($businessId);
        return response()->json($api->groupUpdateParticipant($instance, $body, $query));
    }

    public function updateSetting(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $query = $request->only(['groupJid']);
        $body = $request->only(['action']);
        $api = new EvolutionApi($businessId);
        return response()->json($api->groupUpdateSetting($instance, $body, $query));
    }

    public function leave(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $query = $request->only(['groupJid']);
        $api = new EvolutionApi($businessId);
        return response()->json($api->groupLeaveGroup($instance, $query));
    }

    public function updatePicture(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $query = $request->only(['groupJid']);
        $body = $request->only(['image']);
        $api = new EvolutionApi($businessId);
        return response()->json($api->groupUpdateGroupPicture($instance, $body, $query));
    }

    public function updateSubject(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $query = $request->only(['groupJid']);
        $body = $request->only(['subject']);
        $api = new EvolutionApi($businessId);
        return response()->json($api->groupUpdateGroupSubject($instance, $body, $query));
    }

    public function updateDescription(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $query = $request->only(['groupJid']);
        $body = $request->only(['description']);
        $api = new EvolutionApi($businessId);
        return response()->json($api->groupUpdateGroupDescription($instance, $body, $query));
    }

    public function inviteCode(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $query = $request->only(['groupJid']);
        $api = new EvolutionApi($businessId);
        return response()->json($api->groupInviteCode($instance, $query));
    }

    public function revokeInviteCode(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $query = $request->only(['groupJid']);
        $api = new EvolutionApi($businessId);
        return response()->json($api->groupRevokeInviteCode($instance, $query));
    }

    public function sendInvite(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = $request->only(['groupJid', 'description', 'numbers']);
        return response()->json($api->groupSendInvite($instance, $body));
    }

    public function inviteInfo(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $query = $request->only(['inviteCode']);
        $api = new EvolutionApi($businessId);
        return response()->json($api->groupInviteInfo($instance, $query));
    }

    public function findGroupInfos(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $query = $request->only(['groupJid']);
        $api = new EvolutionApi($businessId);
        return response()->json($api->groupFindGroupInfos($instance, $query));
    }
}
