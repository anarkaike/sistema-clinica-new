<?php

namespace App\Services;

use App\Models\Lookup;
use App\Models\SystemNotification;
use App\Services\Notifications\NotificationChannelDispatcher;
use App\Services\Notifications\NotificationPreferenceResolver;
use Illuminate\Support\Facades\Log;

// 📘 Docs: docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/notifications.md
/**
 * Serviço centralizado para criação de notificações do sistema.
 *
 * Abstrai a lógica de criação de notificações, resolvendo automaticamente
 * os lookups de categoria e subcategoria.
 */
class NotificationService
{
    /**
     * Cache de lookups para evitar queries repetidas.
     *
     * @var array<string, int|null>
     */
    protected static array $lookupCache = [];

    /**
     * Cria uma notificação de agendamento criado.
     */
    public function __construct(
        protected ?NotificationChannelDispatcher $channelDispatcher = null,
        protected ?NotificationPreferenceResolver $preferenceResolver = null
    ) {
    }

    public function notifyAppointmentCreated(
        int $businessId,
        ?int $businessUnitId,
        int $userId,
        string $appointmentTime,
        ?int $relatedEntityId = null
    ): ?SystemNotification {
        return $this->createNotification(
            businessId: $businessId,
            businessUnitId: $businessUnitId,
            userId: $userId,
            title: 'Novo agendamento criado',
            message: "Agendamento para {$appointmentTime}",
            category: 'appointments',
            subcategory: 'booking-created',
            relatedEntityType: 'appointment',
            relatedEntityId: $relatedEntityId
        );
    }

    /**
     * Cria uma notificação de agendamento atualizado.
     */
    public function notifyAppointmentUpdated(
        int $businessId,
        ?int $businessUnitId,
        int $userId,
        string $appointmentTime,
        ?int $relatedEntityId = null
    ): ?SystemNotification {
        return $this->createNotification(
            businessId: $businessId,
            businessUnitId: $businessUnitId,
            userId: $userId,
            title: 'Agendamento atualizado',
            message: "Agendamento para {$appointmentTime} foi atualizado",
            category: 'appointments',
            subcategory: 'booking-updated',
            relatedEntityType: 'appointment',
            relatedEntityId: $relatedEntityId
        );
    }

    /**
     * Cria uma notificação de agendamento cancelado.
     */
    public function notifyAppointmentCancelled(
        int $businessId,
        ?int $businessUnitId,
        int $userId,
        string $appointmentTime,
        ?int $relatedEntityId = null
    ): ?SystemNotification {
        return $this->createNotification(
            businessId: $businessId,
            businessUnitId: $businessUnitId,
            userId: $userId,
            title: 'Agendamento cancelado',
            message: "Agendamento para {$appointmentTime} foi cancelado",
            category: 'appointments',
            subcategory: 'booking-cancelled',
            relatedEntityType: 'appointment',
            relatedEntityId: $relatedEntityId
        );
    }

    /**
     * Cria uma notificação de feedback de paciente recebido.
     */
    public function notifyPatientFeedbackReceived(
        int $businessId,
        ?int $businessUnitId,
        int $userId,
        ?int $relatedEntityId = null
    ): ?SystemNotification {
        return $this->createNotification(
            businessId: $businessId,
            businessUnitId: $businessUnitId,
            userId: $userId,
            title: 'Novo feedback recebido',
            message: 'Um paciente enviou um feedback sobre o atendimento',
            category: 'system',
            subcategory: 'generic',
            relatedEntityType: 'patient_feedback',
            relatedEntityId: $relatedEntityId
        );
    }

    /**
     * Cria uma notificação genérica do sistema.
     */
    public function createNotification(
        int $businessId,
        ?int $businessUnitId,
        int $userId,
        string $title,
        string $message,
        string $category = 'system',
        string $subcategory = 'generic',
        ?string $relatedEntityType = null,
        ?int $relatedEntityId = null
    ): ?SystemNotification {
        $categoryLookupId = $this->resolveLookupId('notification_category', $category);
        $subcategoryLookupId = $this->resolveLookupId('notification_subcategory', $subcategory);

        if ($categoryLookupId === null) {
            Log::warning("[NotificationService] Category lookup not found: {$category}");

            return null;
        }

        $statusLookupId = $this->resolveLookupId('notification_status', 'unread');

        try {
            $notification = SystemNotification::create([
                'business_id' => $businessId,
                'business_unit_id' => $businessUnitId,
                'user_id' => $userId,
                'title' => $title,
                'message' => $message,
                'type' => $category,
                'status' => 'unread',
                'status_lookup_id' => $statusLookupId,
                'category_lookup_id' => $categoryLookupId,
                'subcategory_lookup_id' => $subcategoryLookupId,
                'related_entity_type' => $relatedEntityType,
                'related_entity_id' => $relatedEntityId,
            ]);

            Log::debug("[NotificationService] Created notification: {$title} for user_id={$userId}");

            $this->dispatchChannels($notification);

            return $notification;
        } catch (\Throwable $e) {
            Log::error("[NotificationService] Failed to create notification: {$e->getMessage()}", [
                'title' => $title,
                'user_id' => $userId,
                'business_id' => $businessId,
            ]);

            return null;
        }
    }

    /**
     * Resolve o ID de um lookup por tipo e valor.
     */
    protected function resolveLookupId(string $type, string $value): ?int
    {
        $cacheKey = "{$type}:{$value}";

        if (isset(self::$lookupCache[$cacheKey])) {
            return self::$lookupCache[$cacheKey];
        }

        $lookup = Lookup::where('type', $type)
            ->where('value', $value)
            ->where('is_active', true)
            ->first();

        $lookupId = $lookup?->lookup_id;
        self::$lookupCache[$cacheKey] = $lookupId;

        return $lookupId;
    }

    /**
     * Limpa o cache de lookups (útil para testes).
     */
    public static function clearLookupCache(): void
    {
        self::$lookupCache = [];
    }

    protected function dispatchChannels(SystemNotification $notification): void
    {
        if ($this->channelDispatcher) {
            $this->channelDispatcher->dispatch($notification);
        }
    }
}
