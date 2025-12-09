<?php

namespace App\Http\Controllers\Api\Integrations;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use App\Services\Integrations\EvolutionApi;
use App\Http\Requests\Integrations\Evolution\Chat\ChatMarkMessageAsReadRequest;
use App\Http\Requests\Integrations\Evolution\Chat\ChatUpdateMessageRequest;
use App\Http\Requests\Integrations\Evolution\Chat\ChatFindMessagesRequest;
use App\Http\Requests\Integrations\Evolution\Chat\ChatFindChatsRequest;
use App\Http\Requests\Integrations\Evolution\Chat\ChatFetchProfilePictureUrlRequest;
use App\Http\Requests\Integrations\Evolution\Chat\ChatGetBase64FromMediaMessageRequest;
use App\Http\Requests\Integrations\Evolution\Chat\ChatSendPresenceRequest;
use App\Http\Requests\Integrations\Evolution\Chat\ChatFindContactsRequest;
use App\Http\Requests\Integrations\Evolution\Chat\ChatArchiveChatRequest;
use App\Http\Requests\Integrations\Evolution\Chat\ChatMarkChatUnreadRequest;
use App\Http\Requests\Integrations\Evolution\Chat\ChatDeleteMessageForEveryoneRequest;
use App\Http\Requests\Integrations\Evolution\Chat\ChatFetchBusinessProfileRequest;
use App\Http\Requests\Integrations\Evolution\Chat\ChatFetchProfileRequest;
use App\Http\Requests\Integrations\Evolution\Chat\ChatUpdateProfileNameRequest;
use App\Http\Requests\Integrations\Evolution\Chat\ChatUpdateProfileStatusRequest;
use App\Http\Requests\Integrations\Evolution\Chat\ChatUpdateProfilePictureRequest;
use App\Http\Requests\Integrations\Evolution\Chat\ChatRemoveProfilePictureRequest;
use App\Http\Requests\Integrations\Evolution\Chat\ChatFetchPrivacySettingsRequest;
use App\Http\Requests\Integrations\Evolution\Chat\ChatUpdatePrivacySettingsRequest;

class EvolutionChatController extends Controller
{
    public function markMessageAsRead(ChatMarkMessageAsReadRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $request->only(['readMessages']);
        return response()->json($api->chatMarkMessageAsRead($instance, $body));
    }

    public function updateMessage(ChatUpdateMessageRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $request->only(['number', 'key', 'text']);
        return response()->json($api->chatUpdateMessage($instance, $body));
    }

    public function fetchProfilePictureUrl(ChatFetchProfilePictureUrlRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $request->only(['number']);
        return response()->json($api->chatFetchProfilePictureUrl($instance, $body));
    }

    public function getBase64FromMediaMessage(ChatGetBase64FromMediaMessageRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $request->only(['message', 'convertToMp4']);
        return response()->json($api->chatGetBase64FromMediaMessage($instance, $body));
    }

    public function sendPresence(ChatSendPresenceRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $request->only(['number', 'delay', 'presence']);
        return response()->json($api->chatSendPresence($instance, $body));
    }

    public function findContacts(ChatFindContactsRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $request->only(['where']);
        return response()->json($api->chatFindContacts($instance, $body));
    }

    public function findMessages(ChatFindMessagesRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $request->only(['where', 'page', 'offset']);
        return response()->json($api->chatFindMessages($instance, $body));
    }

    public function findChats(ChatFindChatsRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        return response()->json($api->chatFindChats($instance));
    }

    public function archiveChat(ChatArchiveChatRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $request->only(['lastMessage', 'chat', 'archive']);
        return response()->json($api->chatArchiveChat($instance, $body));
    }

    public function markChatUnread(ChatMarkChatUnreadRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $request->only(['lastMessage', 'chat']);
        return response()->json($api->chatMarkChatUnread($instance, $body));
    }

    public function deleteMessageForEveryone(ChatDeleteMessageForEveryoneRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $request->only(['id', 'remoteJid', 'fromMe', 'participant']);
        return response()->json($api->chatDeleteMessageForEveryone($instance, $body));
    }

    public function fetchBusinessProfile(ChatFetchBusinessProfileRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $request->only(['number']);
        return response()->json($api->chatFetchBusinessProfile($instance, $body));
    }

    public function fetchProfile(ChatFetchProfileRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $request->only(['number']);
        return response()->json($api->chatFetchProfile($instance, $body));
    }

    public function updateProfileName(ChatUpdateProfileNameRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $request->only(['name']);
        return response()->json($api->chatUpdateProfileName($instance, $body));
    }

    public function updateProfileStatus(ChatUpdateProfileStatusRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $request->only(['status']);
        return response()->json($api->chatUpdateProfileStatus($instance, $body));
    }

    public function updateProfilePicture(ChatUpdateProfilePictureRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $request->only(['picture']);
        return response()->json($api->chatUpdateProfilePicture($instance, $body));
    }

    public function removeProfilePicture(ChatRemoveProfilePictureRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        return response()->json($api->chatRemoveProfilePicture($instance));
    }

    public function fetchPrivacySettings(ChatFetchPrivacySettingsRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        return response()->json($api->chatFetchPrivacySettings($instance));
    }

    public function updatePrivacySettings(ChatUpdatePrivacySettingsRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int)$validated['business_id'];
        $instance = (string)$validated['instance'];
        $api = new EvolutionApi($businessId);
        $body = $request->all();
        return response()->json($api->chatUpdatePrivacySettings($instance, $body));
    }
}
