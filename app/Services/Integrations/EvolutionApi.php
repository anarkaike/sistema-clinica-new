<?php

namespace App\Services\Integrations;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * Cliente completo da Evolution API v2.3.
 *
 * Autenticação: header "apikey".
 * Path: maioria dos endpoints requerem sufixo "/{instance}".
 * Corpos: JSON flexível conforme exemplos da coleção Postman.
 * Queries: usar método q() para montar a string.
 */
class EvolutionApi
{
    public function __construct(protected int $businessId)
    {
    }

    /**
     * Cria cliente HTTP configurado com baseUrl, apikey, timeout, retry e idempotência.
     *
     * @param string|null $idempotencyKey Cabeçalho de idempotência (X-Request-Id)
     * @param array $headers Headers adicionais
     */
    protected function client(?string $idempotencyKey = null, array $headers = [])
    {
        $baseUrl = (string)(Config::get('evolution.base_url') ?: 'http://localhost');
        $token = $this->resolveToken();
        $times = (int)Config::get('evolution.retry.times');
        $sleep = (int)Config::get('evolution.retry.sleep');
        $timeout = (int)Config::get('evolution.timeout');
        $headerName = (string)Config::get('evolution.idempotency.header');

        $client = Http::baseUrl(rtrim($baseUrl, '/'))
            ->withHeaders(array_merge(['apikey' => $token], $headers))
            ->timeout($timeout)
            ->retry($times, $sleep, function ($exception, $request) {
                return $exception instanceof \Illuminate\Http\Client\RequestException;
            });

        if ($idempotencyKey) {
            $client = $client->withHeaders([$headerName => $idempotencyKey]);
        }

        return $client;
    }

    /** Resolve token por business (provider=evolution). */
    protected function resolveToken(): string
    {
        if (Schema::hasTable('business_integrations')) {
            $row = DB::table('business_integrations')
                ->where('business_id', $this->businessId)
                ->where('provider', 'evolution')
                ->where('status', 'active')
                ->first();

            if ($row && isset($row->credentials)) {
                $credentials = is_array($row->credentials) ? $row->credentials : json_decode($row->credentials, true);
                if (is_array($credentials) && isset($credentials['token'])) {
                    return (string)$credentials['token'];
                }
            }
        }

        return (string)Config::get('evolution.default_token');
    }

    /**
     * Instance: Create Instance
     * Endpoint: POST {baseUrl}/instance/create
     * Auth: header apikey
     * Body:
     *  - instanceName (string)
     *  - integration: WHATSAPP-BAILEYS | WHATSAPP-BUSINESS | EVOLUTION
     *  - qrcode (bool), token (string), number (string)
     *  - settings: rejectCall, msgCall, groupsIgnore, alwaysOnline, readMessages, readStatus, syncFullHistory
     *  - proxy: host, port, protocol, username, password
     *  - webhook: url, byEvents, base64, headers, events[]
     */
    public function instanceCreate(array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post('instance/create', $body)->json();
    }

    /** Instance: Fetch Instances (query: instanceName?, instanceId?) */
    public function instanceFetch(array $query = [], array $headers = [])
    {
        return $this->client(headers: $headers)->get('instance/fetchInstances', $query)->json();
    }

    /** Instance: Connect (QR Code/Session) com query opcional "number". */
    public function instanceConnect(string $instance, array $query = [], array $headers = [])
    {
        return $this->client(headers: $headers)->get("instance/connect/{$instance}", $query)->json();
    }

    /** Instance: Restart */
    public function instanceRestart(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->post("instance/restart/{$instance}")->json();
    }

    /** Instance: Set Presence (available|unavailable). */
    public function instanceSetPresence(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("instance/setPresence/{$instance}", $body)->json();
    }

    /** Instance: Connection Status. */
    public function instanceConnectionState(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("instance/connectionState/{$instance}")->json();
    }

    /** Instance: Logout. */
    public function instanceLogout(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->delete("instance/logout/{$instance}")->json();
    }

    /** Instance: Delete. */
    public function instanceDelete(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->delete("instance/delete/{$instance}")->json();
    }

    /** Proxy: Set. */
    public function proxySet(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("proxy/set/{$instance}", $body)->json();
    }

    /** Proxy: Find. */
    public function proxyFind(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("proxy/find/{$instance}")->json();
    }

    /** Settings: Set. */
    public function settingsSet(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("settings/set/{$instance}", $body)->json();
    }

    /** Settings: Find. */
    public function settingsFind(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("settings/find/{$instance}")->json();
    }

    /** Message: Send Text (delay?, quoted?, linkPreview?, mentionsEveryOne?, mentioned?). */
    public function messageSendText(string $instance, array $body, ?string $idempotencyKey = null, array $headers = [])
    {
        $times = (int)Config::get('evolution.retry.times');
        $client = $this->client(idempotencyKey: $idempotencyKey, headers: $headers);
        $response = $client->post("message/sendText/{$instance}", $body);
        for ($attempt = 0; $attempt < $times && $response->serverError(); $attempt++) {
            $response = $client->post("message/sendText/{$instance}", $body);
        }
        return $response->json();
    }

    /** Message: Send Media (URL/Base64) (mediatype, mimetype, caption, media, fileName). */
    public function messageSendMedia(string $instance, array $body, ?string $idempotencyKey = null, array $headers = [])
    {
        $times = (int)Config::get('evolution.retry.times');
        $client = $this->client(idempotencyKey: $idempotencyKey, headers: $headers);
        $response = $client->post("message/sendMedia/{$instance}", $body);
        for ($attempt = 0; $attempt < $times && $response->serverError(); $attempt++) {
            $response = $client->post("message/sendMedia/{$instance}", $body);
        }
        return $response->json();
    }

    /** Message: Send PTV (URL/Base64). */
    public function messageSendPtv(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("message/sendPtv/{$instance}", $body)->json();
    }

    /** Message: Send Media File (multipart/form-data). */
    public function messageSendMediaFile(string $instance, array $form, array $headers = [])
    {
        $client = $this->client(headers: $headers)->asMultipart();
        if (isset($form['filePath'])) {
            $filePath = (string)$form['filePath'];
            $client = $client->attach('file', @fopen($filePath, 'r') ?: file_get_contents($filePath), basename($filePath));
            unset($form['filePath']);
        } elseif (isset($form['file'])) {
            $client = $client->attach('file', (string)$form['file'], (string)($form['fileName'] ?? 'upload.bin'));
            unset($form['file']);
        }
        return $client->post("message/sendMedia/{$instance}", $form)->json();
    }

    /** Message: Send PTV File (multipart/form-data). */
    public function messageSendPtvFile(string $instance, array $form, array $headers = [])
    {
        $client = $this->client(headers: $headers)->asMultipart();
        if (isset($form['filePath'])) {
            $filePath = (string)$form['filePath'];
            $client = $client->attach('file', @fopen($filePath, 'r') ?: file_get_contents($filePath), basename($filePath));
            unset($form['filePath']);
        } elseif (isset($form['file'])) {
            $client = $client->attach('file', (string)$form['file'], (string)($form['fileName'] ?? 'upload.mp4'));
            unset($form['file']);
        }
        return $client->post("message/sendPtv/{$instance}", $form)->json();
    }

    /** Message: Send WhatsApp Audio (url ou base64). */
    public function messageSendWhatsAppAudio(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("message/sendWhatsAppAudio/{$instance}", $body)->json();
    }

    /** Message: Send Status/Stories (text|image|video|audio). */
    public function messageSendStatus(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("message/sendStatus/{$instance}", $body)->json();
    }

    /** Message: Send Sticker (url ou base64). */
    public function messageSendSticker(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("message/sendSticker/{$instance}", $body)->json();
    }

    /** Message: Send Location. */
    public function messageSendLocation(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("message/sendLocation/{$instance}", $body)->json();
    }

    /** Message: Send Contact (lista de contatos). */
    public function messageSendContact(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("message/sendContact/{$instance}", $body)->json();
    }

    /** Message: Send Reaction (key do message, reaction). */
    public function messageSendReaction(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("message/sendReaction/{$instance}", $body)->json();
    }

    /** Message: Send Poll (name, selectableCount, values[]). */
    public function messageSendPoll(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("message/sendPoll/{$instance}", $body)->json();
    }

    /** Message: Send List (sections, rows). */
    public function messageSendList(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("message/sendList/{$instance}", $body)->json();
    }

    /** Message: Send Buttons (reply|copy|url|call|pix). */
    public function messageSendButtons(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("message/sendButtons/{$instance}", $body)->json();
    }

    /** Message: Update Block Status (block|unblock). */
    public function messageUpdateBlockStatus(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("message/updateBlockStatus/{$instance}", $body)->json();
    }

    /** Channel Cloud API: Send Template (components body/button). */
    public function messageSendTemplate(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("message/sendTemplate/{$instance}", $body)->json();
    }

    /** Channel Cloud API: Template Create/Find */
    public function templateCreate(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("template/create/{$instance}", $body)->json();
    }
    public function templateFind(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("template/find/{$instance}")->json();
    }

    /** Call: Fake Offer (isVideo, callDuration). */
    public function callOffer(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("call/offer/{$instance}", $body)->json();
    }

    /** Chat: Verify WhatsApp Numbers. */
    public function chatWhatsappNumbers(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("chat/whatsappNumbers/{$instance}", $body)->json();
    }

    /** Chat: Mark Message As Read. */
    public function chatMarkMessageAsRead(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("chat/markMessageAsRead/{$instance}", $body)->json();
    }

    /** Chat: Archive Chat. */
    public function chatArchiveChat(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("chat/archiveChat/{$instance}", $body)->json();
    }

    /** Chat: Mark Chat Unread. */
    public function chatMarkChatUnread(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("chat/markChatUnread/{$instance}", $body)->json();
    }

    /** Chat: Delete Message For Everyone. */
    public function chatDeleteMessageForEveryone(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->delete("chat/deleteMessageForEveryone/{$instance}", $body)->json();
    }

    /** Chat: Fetch Profile Picture URL. */
    public function chatFetchProfilePictureUrl(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("chat/fetchProfilePictureUrl/{$instance}", $body)->json();
    }

    /** Chat: Get Base64 From Media Message. */
    public function chatGetBase64FromMediaMessage(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("chat/getBase64FromMediaMessage/{$instance}", $body)->json();
    }

    /** Chat: Update Message. */
    public function chatUpdateMessage(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("chat/updateMessage/{$instance}", $body)->json();
    }

    /** Chat: Send Presence (composing...). */
    public function chatSendPresence(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("chat/sendPresence/{$instance}", $body)->json();
    }

    /** Chat: Find Contacts (filtros em "where"). */
    public function chatFindContacts(string $instance, array $body = [], array $headers = [])
    {
        return $this->client(headers: $headers)->post("chat/findContacts/{$instance}", $body)->json();
    }

    /** Chat: Find Messages (filtros em "where", paginação). */
    public function chatFindMessages(string $instance, array $body = [], array $headers = [])
    {
        return $this->client(headers: $headers)->post("chat/findMessages/{$instance}", $body)->json();
    }

    /** Chat: Find Status Message (remoteJid, id). */
    public function chatFindStatusMessage(string $instance, array $body = [], array $headers = [])
    {
        return $this->client(headers: $headers)->post("chat/findStatusMessage/{$instance}", $body)->json();
    }

    /** Chat: Find Chats. */
    public function chatFindChats(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->post("chat/findChats/{$instance}")->json();
    }

    /** Chat: Fetch Business Profile. */
    public function chatFetchBusinessProfile(string $instance, array $body = [], array $headers = [])
    {
        return $this->client(headers: $headers)->post("chat/fetchBusinessProfile/{$instance}", $body)->json();
    }

    /** Chat: Fetch Profile. */
    public function chatFetchProfile(string $instance, array $body = [], array $headers = [])
    {
        return $this->client(headers: $headers)->post("chat/fetchProfile/{$instance}", $body)->json();
    }

    /** Chat: Update Profile Name. */
    public function chatUpdateProfileName(string $instance, array $body = [], array $headers = [])
    {
        return $this->client(headers: $headers)->post("chat/updateProfileName/{$instance}", $body)->json();
    }

    /** Chat: Update Profile Status. */
    public function chatUpdateProfileStatus(string $instance, array $body = [], array $headers = [])
    {
        return $this->client(headers: $headers)->post("chat/updateProfileStatus/{$instance}", $body)->json();
    }

    /** Chat: Update Profile Picture. */
    public function chatUpdateProfilePicture(string $instance, array $body = [], array $headers = [])
    {
        return $this->client(headers: $headers)->post("chat/updateProfilePicture/{$instance}", $body)->json();
    }

    /** Chat: Remove Profile Picture. */
    public function chatRemoveProfilePicture(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->delete("chat/removeProfilePicture/{$instance}")->json();
    }

    /** Chat: Fetch Privacy Settings. */
    public function chatFetchPrivacySettings(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("chat/fetchPrivacySettings/{$instance}")->json();
    }

    /** Chat: Update Privacy Settings. */
    public function chatUpdatePrivacySettings(string $instance, array $body = [], array $headers = [])
    {
        return $this->client(headers: $headers)->post("chat/updatePrivacySettings/{$instance}", $body)->json();
    }

    /** Label: Find Labels. */
    public function labelFindLabels(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("label/findLabels/{$instance}")->json();
    }

    /** Label: Handle Label (add|remove). */
    public function labelHandleLabel(string $instance, array $body = [], array $headers = [])
    {
        return $this->client(headers: $headers)->post("label/handleLabel/{$instance}", $body)->json();
    }

    /** Group: Create. */
    public function groupCreate(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("group/create/{$instance}", $body)->json();
    }

    /** Group: Update Picture (query groupJid). */
    public function groupUpdateGroupPicture(string $instance, array $body, array $query = [], array $headers = [])
    {
        return $this->client(headers: $headers)->post("group/updateGroupPicture/{$instance}" . $this->q($query), $body)->json();
    }

    /** Group: Update Subject (query groupJid). */
    public function groupUpdateGroupSubject(string $instance, array $body, array $query = [], array $headers = [])
    {
        return $this->client(headers: $headers)->post("group/updateGroupSubject/{$instance}" . $this->q($query), $body)->json();
    }

    /** Group: Update Description (query groupJid). */
    public function groupUpdateGroupDescription(string $instance, array $body, array $query = [], array $headers = [])
    {
        return $this->client(headers: $headers)->post("group/updateGroupDescription/{$instance}" . $this->q($query), $body)->json();
    }

    /** Group: Invite Code (query groupJid). */
    public function groupInviteCode(string $instance, array $query = [], array $headers = [])
    {
        return $this->client(headers: $headers)->get("group/inviteCode/{$instance}" . $this->q($query))->json();
    }

    /** Group: Revoke Invite Code (query groupJid). */
    public function groupRevokeInviteCode(string $instance, array $query = [], array $headers = [])
    {
        return $this->client(headers: $headers)->post("group/revokeInviteCode/{$instance}" . $this->q($query))->json();
    }

    /** Group: Send Invite Url (numbers[], description). */
    public function groupSendInvite(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("group/sendInvite/{$instance}", $body)->json();
    }

    /** Group: Invite Info (query inviteCode). */
    public function groupInviteInfo(string $instance, array $query = [], array $headers = [])
    {
        return $this->client(headers: $headers)->get("group/inviteInfo/{$instance}" . $this->q($query))->json();
    }

    /** Group: Find Group Infos (query groupJid). */
    public function groupFindGroupInfos(string $instance, array $query = [], array $headers = [])
    {
        return $this->client(headers: $headers)->get("group/findGroupInfos/{$instance}" . $this->q($query))->json();
    }

    /** Group: Fetch All Groups (query getParticipants). */
    public function groupFetchAllGroups(string $instance, array $query = [], array $headers = [])
    {
        return $this->client(headers: $headers)->get("group/fetchAllGroups/{$instance}" . $this->q($query))->json();
    }

    /** Group: Participants (query groupJid). */
    public function groupParticipants(string $instance, array $query = [], array $headers = [])
    {
        return $this->client(headers: $headers)->get("group/participants/{$instance}" . $this->q($query))->json();
    }

    /** Group: Update Participant (action add|remove|promote|demote + participants[]). */
    public function groupUpdateParticipant(string $instance, array $body, array $query = [], array $headers = [])
    {
        return $this->client(headers: $headers)->post("group/updateParticipant/{$instance}" . $this->q($query), $body)->json();
    }

    /** Group: Update Setting (announcement|not_announcement|locked|unlocked). */
    public function groupUpdateSetting(string $instance, array $body, array $query = [], array $headers = [])
    {
        return $this->client(headers: $headers)->post("group/updateSetting/{$instance}" . $this->q($query), $body)->json();
    }

    /** Group: Toggle Ephemeral (expiration 0|86400|604800|7776000). */
    public function groupToggleEphemeral(string $instance, array $body, array $query = [], array $headers = [])
    {
        return $this->client(headers: $headers)->post("group/toggleEphemeral/{$instance}" . $this->q($query), $body)->json();
    }

    /** Group: Leave Group (query groupJid). */
    public function groupLeaveGroup(string $instance, array $query = [], array $headers = [])
    {
        return $this->client(headers: $headers)->delete("group/leaveGroup/{$instance}" . $this->q($query))->json();
    }

    /** Integrations: Webhook Set/Find. */
    public function webhookSet(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("webhook/set/{$instance}", $body)->json();
    }
    public function webhookFind(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("webhook/find/{$instance}")->json();
    }

    /** Integrations: Websocket Set/Find. */
    public function websocketSet(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("websocket/set/{$instance}", $body)->json();
    }
    public function websocketFind(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("websocket/find/{$instance}")->json();
    }

    /** Integrations: RabbitMQ Set/Find. */
    public function rabbitmqSet(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("rabbitmq/set/{$instance}", $body)->json();
    }
    public function rabbitmqFind(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("rabbitmq/find/{$instance}")->json();
    }

    /** Integrations: SQS Set/Find. */
    public function sqsSet(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("sqs/set/{$instance}", $body)->json();
    }
    public function sqsFind(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("sqs/find/{$instance}")->json();
    }

    /** Integrations: NATS Set/Find. */
    public function natsSet(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("nats/set/{$instance}", $body)->json();
    }
    public function natsFind(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("nats/find/{$instance}")->json();
    }

    /** Integrations: Pusher Set/Find. */
    public function pusherSet(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("pusher/set/{$instance}", $body)->json();
    }
    public function pusherFind(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("pusher/find/{$instance}")->json();
    }

    /** Channel: Evolution Channel Webhook (exemplo de payload). */
    public function channelEvolutionWebhook(array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post('webhook/evolution', $body)->json();
    }

    /** Chatbot: Chatwoot Set/Find */
    public function chatwootSet(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("chatwoot/set/{$instance}", $body)->json();
    }
    public function chatwootFind(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("chatwoot/find/{$instance}")->json();
    }

    /** Chatbot: Typebot */
    public function typebotChangeStatus(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("typebot/changeStatus/{$instance}", $body)->json();
    }
    public function typebotSettings(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("typebot/settings/{$instance}", $body)->json();
    }
    public function typebotFetchSettings(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("typebot/fetchSettings/{$instance}")->json();
    }
    public function typebotCreate(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("typebot/create/{$instance}", $body)->json();
    }
    public function typebotFind(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("typebot/find/{$instance}")->json();
    }
    public function typebotFetch(string $instance, string $typebotId, array $headers = [])
    {
        return $this->client(headers: $headers)->get("typebot/fetch/{$typebotId}/{$instance}")->json();
    }
    public function typebotUpdate(string $instance, string $typebotId, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->put("typebot/update/{$typebotId}/{$instance}", $body)->json();
    }
    public function typebotDelete(string $instance, string $typebotId, array $headers = [])
    {
        return $this->client(headers: $headers)->delete("typebot/delete/{$typebotId}/{$instance}")->json();
    }
    public function typebotStart(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("typebot/start/{$instance}", $body)->json();
    }

    /** Chatbot: Evolution Bot */
    public function evolutionBotChangeStatus(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("evolutionBot/changeStatus/{$instance}", $body)->json();
    }
    public function evolutionBotSettings(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("evolutionBot/settings/{$instance}", $body)->json();
    }
    public function evolutionBotFetchSettings(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("evolutionBot/fetchSettings/{$instance}")->json();
    }
    public function evolutionBotCreate(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("evolutionBot/create/{$instance}", $body)->json();
    }
    public function evolutionBotFind(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("evolutionBot/find/{$instance}")->json();
    }
    public function evolutionBotFetch(string $instance, string $evolutionBotId, array $headers = [])
    {
        return $this->client(headers: $headers)->get("evolutionBot/fetch/{$evolutionBotId}/{$instance}")->json();
    }
    public function evolutionBotUpdate(string $instance, string $evolutionBotId, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->put("evolutionBot/update/{$evolutionBotId}/{$instance}", $body)->json();
    }
    public function evolutionBotDelete(string $instance, string $evolutionBotId, array $headers = [])
    {
        return $this->client(headers: $headers)->delete("evolutionBot/delete/{$evolutionBotId}/{$instance}")->json();
    }

    /** Chatbot: OpenAI */
    public function openaiChangeStatus(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("openai/changeStatus/{$instance}", $body)->json();
    }
    public function openaiSettings(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("openai/settings/{$instance}", $body)->json();
    }
    public function openaiFetchSettings(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("openai/fetchSettings/{$instance}")->json();
    }
    public function openaiCreate(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("openai/create/{$instance}", $body)->json();
    }
    public function openaiFind(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("openai/find/{$instance}")->json();
    }
    public function openaiFetch(string $instance, string $openaiBotId, array $headers = [])
    {
        return $this->client(headers: $headers)->get("openai/fetch/{$openaiBotId}/{$instance}")->json();
    }
    public function openaiUpdate(string $instance, string $openaiBotId, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->put("openai/update/{$openaiBotId}/{$instance}", $body)->json();
    }
    public function openaiDelete(string $instance, string $openaiBotId, array $headers = [])
    {
        return $this->client(headers: $headers)->delete("openai/delete/{$openaiBotId}/{$instance}")->json();
    }
    public function openaiCredsSet(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("openai/creds/{$instance}", $body)->json();
    }
    public function openaiCredsGet(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("openai/creds/{$instance}")->json();
    }
    public function openaiCredsDelete(string $instance, string $openaiCredsId, array $headers = [])
    {
        return $this->client(headers: $headers)->delete("openai/creds/{$openaiCredsId}/{$instance}")->json();
    }

    /** Chatbot: Dify */
    public function difyChangeStatus(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("dify/changeStatus/{$instance}", $body)->json();
    }
    public function difySettings(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("dify/settings/{$instance}", $body)->json();
    }
    public function difyFetchSettings(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("dify/fetchSettings/{$instance}")->json();
    }
    public function difyCreate(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("dify/create/{$instance}", $body)->json();
    }
    public function difyFind(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("dify/find/{$instance}")->json();
    }
    public function difyFetch(string $instance, string $difyId, array $headers = [])
    {
        return $this->client(headers: $headers)->get("dify/fetch/{$difyId}/{$instance}")->json();
    }
    public function difyUpdate(string $instance, string $difyId, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->put("dify/update/{$difyId}/{$instance}", $body)->json();
    }
    public function difyDelete(string $instance, string $difyId, array $headers = [])
    {
        return $this->client(headers: $headers)->delete("dify/delete/{$difyId}/{$instance}")->json();
    }

    /** Chatbot: Flowise */
    public function flowiseChangeStatus(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("flowise/changeStatus/{$instance}", $body)->json();
    }
    public function flowiseSettings(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("flowise/settings/{$instance}", $body)->json();
    }
    public function flowiseFetchSettings(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("flowise/fetchSettings/{$instance}")->json();
    }
    public function flowiseCreate(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("flowise/create/{$instance}", $body)->json();
    }
    public function flowiseFind(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("flowise/find/{$instance}")->json();
    }
    public function flowiseFetch(string $instance, string $flowiseId, array $headers = [])
    {
        return $this->client(headers: $headers)->get("flowise/fetch/{$flowiseId}/{$instance}")->json();
    }
    public function flowiseUpdate(string $instance, string $flowiseId, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->put("flowise/update/{$flowiseId}/{$instance}", $body)->json();
    }
    public function flowiseDelete(string $instance, string $flowiseId, array $headers = [])
    {
        return $this->client(headers: $headers)->delete("flowise/delete/{$flowiseId}/{$instance}")->json();
    }

    /** Chatbot: N8N */
    public function n8nChangeStatus(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("n8n/changeStatus/{$instance}", $body)->json();
    }
    public function n8nSettings(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("n8n/settings/{$instance}", $body)->json();
    }
    public function n8nFetchSettings(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("n8n/fetchSettings/{$instance}")->json();
    }
    public function n8nCreate(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("n8n/create/{$instance}", $body)->json();
    }
    public function n8nFind(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("n8n/find/{$instance}")->json();
    }
    public function n8nFetch(string $instance, string $n8nId, array $headers = [])
    {
        return $this->client(headers: $headers)->get("n8n/fetch/{$n8nId}/{$instance}")->json();
    }
    public function n8nUpdate(string $instance, string $n8nId, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->put("n8n/update/{$n8nId}/{$instance}", $body)->json();
    }
    public function n8nDelete(string $instance, string $n8nId, array $headers = [])
    {
        return $this->client(headers: $headers)->delete("n8n/delete/{$n8nId}/{$instance}")->json();
    }

    /** Chatbot: EvoAI */
    public function evoaiChangeStatus(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("evoai/changeStatus/{$instance}", $body)->json();
    }
    public function evoaiSettings(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("evoai/settings/{$instance}", $body)->json();
    }
    public function evoaiFetchSettings(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("evoai/fetchSettings/{$instance}")->json();
    }
    public function evoaiCreate(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("evoai/create/{$instance}", $body)->json();
    }
    public function evoaiFind(string $instance, array $headers = [])
    {
        return $this->client(headers: $headers)->get("evoai/find/{$instance}")->json();
    }
    public function evoaiFetch(string $instance, string $evoaiId, array $headers = [])
    {
        return $this->client(headers: $headers)->get("evoai/fetch/{$evoaiId}/{$instance}")->json();
    }
    public function evoaiUpdate(string $instance, string $evoaiId, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->put("evoai/update/{$evoaiId}/{$instance}", $body)->json();
    }
    public function evoaiDelete(string $instance, string $evoaiId, array $headers = [])
    {
        return $this->client(headers: $headers)->delete("evoai/delete/{$evoaiId}/{$instance}")->json();
    }

    /** Storage: S3 Get Media/Url. */
    public function s3GetMedia(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("s3/getMedia/{$instance}", $body)->json();
    }
    public function s3GetMediaUrl(string $instance, array $body, array $headers = [])
    {
        return $this->client(headers: $headers)->post("s3/getMediaUrl/{$instance}", $body)->json();
    }

    /** Utilities */
    /** Monta query string a partir de array. */
    protected function q(array $query): string
    {
        if (empty($query)) return '';
        return '?' . http_build_query($query);
    }

    /** Informational: GET baseUrl */
    public function info(array $headers = [])
    {
        return $this->client(headers: $headers)->get('')
            ->json();
    }

    /** Metrics: GET /metrics (basic auth) */
    public function metrics(string $username, string $password, array $headers = [])
    {
        $baseUrl = (string)(Config::get('evolution.base_url') ?: 'http://localhost');
        return Http::baseUrl(rtrim($baseUrl, '/'))
            ->withHeaders($headers)
            ->withBasicAuth($username, $password)
            ->get('metrics')
            ->json();
    }
}
