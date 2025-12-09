# Rotas Evolution API

Base path: `/api/v1/integrations/evolution/*`

Campos padrão em quase todas as rotas:
- `business_id` (int, obrigatório)
- `instance` (string, obrigatório em operações por instância)

Mensagens
- POST `messages/text`
- POST `messages/media`
- POST `messages/audio`
- POST `messages/status`
- POST `messages/sticker`
- POST `messages/location`
- POST `messages/contact`
- POST `messages/reaction`
- POST `messages/poll`
- POST `messages/list`
- POST `messages/buttons`

Upload
- POST `messages/media-file` (multipart `file` obrigatório)
- POST `messages/ptv-file` (multipart `file` obrigatório)

Templates e Channel
- POST `templates/create` (enum `category`: AUTHENTICATION|MARKETING|UTILITY)
- GET `templates/find`
- POST `channel/sendTemplate` (componentes obrigatórios)

Instance
- POST `instance/create`
- GET `instance/fetch`
- GET `instance/connect`
- POST `instance/restart`
- POST `instance/setPresence` (enum `presence`: available|unavailable)
- GET `instance/connectionState`
- DELETE `instance/logout`
- DELETE `instance/delete`

Settings
- POST `settings/set`
- GET `settings/find`

Proxy
- POST `proxy/set`
- GET `proxy/find`

Group
- GET `groups/fetchAll`
- GET `groups/participants`
- POST `groups/updateParticipant` (enum `action`: add|remove|promote|demote)
- POST `groups/updateSetting` (enum `action`: announcement|not_announcement|locked|unlocked)
- DELETE `groups/leave`
- POST `groups/updatePicture`
- POST `groups/updateSubject`
- POST `groups/updateDescription`
- GET `groups/inviteCode`
- POST `groups/revokeInviteCode`
- POST `groups/sendInvite`
- GET `groups/inviteInfo`
- GET `groups/findGroupInfos`

Chat
- POST `chat/markMessageAsRead`
- POST `chat/updateMessage`
- POST `chat/fetchProfilePictureUrl`
- POST `chat/getBase64FromMediaMessage`
- POST `chat/sendPresence`
- POST `chat/findContacts`
- POST `chat/findMessages`
- POST `chat/findChats`
- POST `chat/archiveChat`
- POST `chat/markChatUnread`
- DELETE `chat/deleteMessageForEveryone`
- POST `chat/fetchBusinessProfile`
- POST `chat/fetchProfile`
- POST `chat/updateProfileName`
- POST `chat/updateProfileStatus`
- POST `chat/updateProfilePicture`
- DELETE `chat/removeProfilePicture`
- GET `chat/fetchPrivacySettings`
- POST `chat/updatePrivacySettings`

Storage (S3)
- POST `storage/s3/getMedia`
- POST `storage/s3/getMediaUrl` (`id` obrigatório)

Info
- POST `info`
- POST `metrics` (`username`, `password` obrigatórios)

Observações
- Respostas de validação retornam 422 com: `type`, `title`, `status`, `detail`, `errors`, `request_id`.
