<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Traits\ApiResponseTrait;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Response;
use OwenIt\Auditing\Models\Audit;

/**
 * Controller para consulta e exportação de audits
 * 
 * Permite consultar histórico de mudanças em modelos auditados
 * e exportar dados para compliance LGPD
 */
class AuditController extends Controller
{
    use ApiResponseTrait;

    /**
     * Lista audits com filtros
     * 
     * @param Request $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function index(Request $request)
    {
        $query = Audit::query()
            ->with('user')
            ->latest();

        // Filtro por tipo de modelo
        if ($request->has('auditable_type')) {
            $query->where('auditable_type', $request->auditable_type);
        }

        // Filtro por ID do modelo
        if ($request->has('auditable_id')) {
            $query->where('auditable_id', $request->auditable_id);
        }

        // Filtro por usuário que fez a mudança
        if ($request->has('user_id')) {
            $query->where('user_id', $request->user_id);
        }

        // Filtro por tipo de evento (created, updated, deleted, restored)
        if ($request->has('event')) {
            $query->where('event', $request->event);
        }

        // Filtro por período
        if ($request->has('start_date')) {
            $query->whereDate('created_at', '>=', $request->start_date);
        }

        if ($request->has('end_date')) {
            $query->whereDate('created_at', '<=', $request->end_date);
        }

        // Filtro por IP
        if ($request->has('ip_address')) {
            $query->where('ip_address', $request->ip_address);
        }

        $audits = $query->paginate($request->get('per_page', 50));

        return $this->successResponse($audits);
    }

    /**
     * Retorna audits de um modelo específico
     * 
     * @param Request $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function forModel(Request $request)
    {
        $request->validate([
            'auditable_type' => 'required|string',
            'auditable_id' => 'required|integer',
        ]);

        $audits = Audit::query()
            ->where('auditable_type', $request->auditable_type)
            ->where('auditable_id', $request->auditable_id)
            ->with('user')
            ->latest()
            ->paginate(20);

        return $this->successResponse($audits);
    }

    /**
     * Exporta audits em formato CSV
     * 
     * @param Request $request
     * @return \Symfony\Component\HttpFoundation\StreamedResponse
     */
    public function exportCsv(Request $request)
    {
        $request->validate([
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'auditable_type' => 'nullable|string',
            'user_id' => 'nullable|integer',
        ]);

        $query = $this->buildExportQuery($request);

        $filename = 'audits_' . now()->format('Y-m-d_His') . '.csv';

        return Response::streamDownload(function () use ($query) {
            $handle = fopen('php://output', 'w');

            // Cabeçalho CSV
            fputcsv($handle, [
                'ID',
                'Modelo',
                'ID do Modelo',
                'Evento',
                'Usuário ID',
                'Usuário Nome',
                'IP',
                'User Agent',
                'Atributo',
                'Valor Antigo',
                'Valor Novo',
                'Data/Hora',
            ]);

            // Processar em chunks para evitar memory overflow
            $query->chunk(1000, function ($audits) use ($handle) {
                foreach ($audits as $audit) {
                    $modified = $audit->getModified();
                    
                    if (empty($modified)) {
                        // Se não há modificações (ex: created), adiciona uma linha
                        fputcsv($handle, [
                            $audit->id,
                            class_basename($audit->auditable_type),
                            $audit->auditable_id,
                            $audit->event,
                            $audit->user_id,
                            $audit->user?->name ?? 'N/A',
                            $audit->ip_address,
                            $audit->user_agent,
                            '-',
                            '-',
                            '-',
                            $audit->created_at->format('Y-m-d H:i:s'),
                        ]);
                    } else {
                        // Para cada atributo modificado, adiciona uma linha
                        foreach ($modified as $attribute => $values) {
                            fputcsv($handle, [
                                $audit->id,
                                class_basename($audit->auditable_type),
                                $audit->auditable_id,
                                $audit->event,
                                $audit->user_id,
                                $audit->user?->name ?? 'N/A',
                                $audit->ip_address,
                                $audit->user_agent,
                                $attribute,
                                $values['old'] ?? '-',
                                $values['new'] ?? '-',
                                $audit->created_at->format('Y-m-d H:i:s'),
                            ]);
                        }
                    }
                }
            });

            fclose($handle);
        }, $filename, [
            'Content-Type' => 'text/csv',
            'Content-Disposition' => "attachment; filename=\"{$filename}\"",
        ]);
    }

    /**
     * Exporta audits em formato JSON
     * 
     * @param Request $request
     * @return \Symfony\Component\HttpFoundation\StreamedResponse
     */
    public function exportJson(Request $request)
    {
        $request->validate([
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'auditable_type' => 'nullable|string',
            'user_id' => 'nullable|integer',
        ]);

        $query = $this->buildExportQuery($request);

        $filename = 'audits_' . now()->format('Y-m-d_His') . '.json';

        return Response::streamDownload(function () use ($query) {
            $handle = fopen('php://output', 'w');

            fwrite($handle, "[\n");

            $first = true;
            $query->chunk(1000, function ($audits) use ($handle, &$first) {
                foreach ($audits as $audit) {
                    if (!$first) {
                        fwrite($handle, ",\n");
                    }
                    $first = false;

                    $data = [
                        'id' => $audit->id,
                        'auditable_type' => $audit->auditable_type,
                        'auditable_id' => $audit->auditable_id,
                        'event' => $audit->event,
                        'user_id' => $audit->user_id,
                        'user_name' => $audit->user?->name,
                        'ip_address' => $audit->ip_address,
                        'user_agent' => $audit->user_agent,
                        'old_values' => $audit->old_values,
                        'new_values' => $audit->new_values,
                        'modified' => $audit->getModified(),
                        'created_at' => $audit->created_at->toIso8601String(),
                    ];

                    fwrite($handle, json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
                }
            });

            fwrite($handle, "\n]");
            fclose($handle);
        }, $filename, [
            'Content-Type' => 'application/json',
            'Content-Disposition' => "attachment; filename=\"{$filename}\"",
        ]);
    }

    /**
     * Constrói query base para exportação
     * 
     * @param Request $request
     * @return \Illuminate\Database\Eloquent\Builder
     */
    private function buildExportQuery(Request $request)
    {
        $query = Audit::query()
            ->with('user')
            ->whereBetween('created_at', [
                $request->start_date . ' 00:00:00',
                $request->end_date . ' 23:59:59',
            ])
            ->orderBy('created_at', 'asc');

        if ($request->has('auditable_type')) {
            $query->where('auditable_type', $request->auditable_type);
        }

        if ($request->has('user_id')) {
            $query->where('user_id', $request->user_id);
        }

        if ($request->has('event')) {
            $query->where('event', $request->event);
        }

        return $query;
    }

    /**
     * Retorna estatísticas de auditoria
     * 
     * @param Request $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function stats(Request $request)
    {
        $request->validate([
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
        ]);

        $query = Audit::query();

        if ($request->has('start_date') && $request->has('end_date')) {
            $query->whereBetween('created_at', [
                $request->start_date . ' 00:00:00',
                $request->end_date . ' 23:59:59',
            ]);
        }

        $stats = [
            'total_audits' => $query->count(),
            'by_event' => $query->groupBy('event')
                ->selectRaw('event, count(*) as count')
                ->pluck('count', 'event'),
            'by_model' => $query->groupBy('auditable_type')
                ->selectRaw('auditable_type, count(*) as count')
                ->pluck('count', 'auditable_type'),
            'top_users' => $query->whereNotNull('user_id')
                ->groupBy('user_id')
                ->selectRaw('user_id, count(*) as count')
                ->orderByDesc('count')
                ->limit(10)
                ->with('user:id,name')
                ->get()
                ->map(fn($item) => [
                    'user_id' => $item->user_id,
                    'user_name' => $item->user?->name,
                    'count' => $item->count,
                ]),
        ];

        return $this->successResponse($stats);
    }
}
