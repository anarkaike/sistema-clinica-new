<?php

use App\Mail\PasswordResetMail;
use App\Notifications\PasswordResetNotification;
use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;

use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\Log;

Log::info('routes/console.php is being loaded');

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Artisan::command('mail:test {to}', function (string $to) {
    $token = str_repeat('x', 64);
    $url = url('/login').'?page=forgot-new-password&email='.urlencode($to).'&token='.urlencode($token);
    try {
        Notification::route('mail', $to)->notifyNow(new PasswordResetNotification($to, config('app.name'), $url));
        $this->info('Email enviado para '.$to);
    } catch (\Throwable $e) {
        $this->error('Falha no MailerSend: '.$e->getMessage());
        $this->info('Fazendo fallback para mailer LOG...');
        Mail::mailer('log')->to($to)->send(new PasswordResetMail($to, config('app.name'), $url));
        $this->info('Email (LOG) gerado para '.$to);
    }
})->purpose('Enviar email de teste via MailerSend');

Artisan::command('inspect:mcp-response', function () {
    $this->call(\App\Console\Commands\InspectMcpResponseCommand::class);
})->purpose('Inspect MCP responses for AI log processing');

Artisan::command('test:ai-log-processor', function () {
    $this->call(\App\Console\Commands\TestAiLogProcessorCommand::class);
})->purpose('Test AI log processor functionality');
