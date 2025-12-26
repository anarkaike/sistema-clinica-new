<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log; // Adicionado

class BrowserLogController extends Controller
{
    public function store(Request $request)
    {
        $logs = $request->json('logs', []);

        if (empty($logs)) {
            return response()->json(['status' => 'no logs received'], 200);
        }

        foreach ($logs as $logData) {
            $message = $logData['message'] ?? 'No message provided';
            $level = $logData['level'] ?? 'info'; // 'info', 'warn', 'error'

                    // Mapeia 'warn' para 'warning' para compatibilidade com PSR-3
                    if ($level === 'warn') {
                        $level = 'warning';
                    }
            $timestamp = $logData['timestamp'] ?? now()->toDateTimeString();

            // Determina o canal de log com base no nível
            $channel = match ($level) {
                'error' => 'browser-error',
                'warn' => 'browser-warn',
                'info' => 'browser-info',
                default => 'browser-info', // Fallback para info se o nível não for reconhecido
            };

            Log::channel($channel)->log($level, $message, ['timestamp' => $timestamp]);
        }

        return response()->json(['status' => 'success']);
    }
}
