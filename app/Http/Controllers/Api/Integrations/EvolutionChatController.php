<?php

namespace App\Http\Controllers\Api\Integrations;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use App\Services\Integrations\EvolutionApi;

class EvolutionChatController extends Controller
{
    public function markMessageAsRead(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = $request->only(['readMessages']);
        return response()->json($api->chatMarkMessageAsRead($instance, $body));
    }

    public function updateMessage(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = $request->only(['number', 'key', 'text']);
        return response()->json($api->chatUpdateMessage($instance, $body));
    }

    public function fetchProfilePictureUrl(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = $request->only(['number']);
        return response()->json($api->chatFetchProfilePictureUrl($instance, $body));
    }

    public function getBase64FromMediaMessage(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = $request->only(['message', 'convertToMp4']);
        return response()->json($api->chatGetBase64FromMediaMessage($instance, $body));
    }

    public function sendPresence(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = $request->only(['number', 'delay', 'presence']);
        return response()->json($api->chatSendPresence($instance, $body));
    }

    public function findContacts(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = $request->only(['where']);
        return response()->json($api->chatFindContacts($instance, $body));
    }

    public function findMessages(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = $request->only(['where', 'page', 'offset']);
        return response()->json($api->chatFindMessages($instance, $body));
    }

    public function findChats(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        return response()->json($api->chatFindChats($instance));
    }

    public function archiveChat(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = $request->only(['lastMessage', 'chat', 'archive']);
        return response()->json($api->chatArchiveChat($instance, $body));
    }

    public function markChatUnread(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = $request->only(['lastMessage', 'chat']);
        return response()->json($api->chatMarkChatUnread($instance, $body));
    }

    public function deleteMessageForEveryone(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = $request->only(['id', 'remoteJid', 'fromMe', 'participant']);
        return response()->json($api->chatDeleteMessageForEveryone($instance, $body));
    }

    public function fetchBusinessProfile(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = $request->only(['number']);
        return response()->json($api->chatFetchBusinessProfile($instance, $body));
    }

    public function fetchProfile(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = $request->only(['number']);
        return response()->json($api->chatFetchProfile($instance, $body));
    }

    public function updateProfileName(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = $request->only(['name']);
        return response()->json($api->chatUpdateProfileName($instance, $body));
    }

    public function updateProfileStatus(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = $request->only(['status']);
        return response()->json($api->chatUpdateProfileStatus($instance, $body));
    }

    public function updateProfilePicture(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = $request->only(['picture']);
        return response()->json($api->chatUpdateProfilePicture($instance, $body));
    }

    public function removeProfilePicture(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        return response()->json($api->chatRemoveProfilePicture($instance));
    }

    public function fetchPrivacySettings(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        return response()->json($api->chatFetchPrivacySettings($instance));
    }

    public function updatePrivacySettings(Request $request)
    {
        $businessId = (int)$request->input('business_id');
        $instance = (string)$request->input('instance');
        $api = new EvolutionApi($businessId);
        $body = $request->all();
        return response()->json($api->chatUpdatePrivacySettings($instance, $body));
    }
}
