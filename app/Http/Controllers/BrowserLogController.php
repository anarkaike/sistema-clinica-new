<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BrowserLogController extends Controller
{
    public function store(Request $request)
    {
        $logs = $request->json('logs', []);

        if (empty($logs)) {
            return response()->json(['status' => 'no logs received'], 200);
        }

        $logFile = storage_path('logs/browser.log');
        $logContent = '';

        foreach ($logs as $logData) {
            $message = $logData['message'] ?? 'No message provided';
            $level = $logData['level'] ?? 'info';
            $timestamp = $logData['timestamp'] ?? now()->toDateTimeString();
            // Contexto pode ser adicionado aqui se necessário, mas por enquanto, apenas a mensagem

            $logEntry = sprintf(
                "[%s] %s.%s: %s\n",
                $timestamp,
                config('app.env'),
                $level,
                $message
            );
            $logContent .= $logEntry;
        }

        file_put_contents($logFile, $logContent, FILE_APPEND);

        return response()->json(['status' => 'success']);
    }
}
