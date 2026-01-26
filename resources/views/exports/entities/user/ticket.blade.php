<!doctype html>
<html lang="{{ app()->getLocale() }}">
<head>
    <meta charset="utf-8">
    <title>User Ticket</title>
    <style>
        body { font-family: 'Courier New', Courier, monospace; margin: 0; width: 100%; font-size: 12px; }
        .ticket { width: 100%; text-align: center; }
        .title { font-size: 16px; font-weight: bold; margin-bottom: 5px; }
        .info { margin-bottom: 10px; border-bottom: 1px dashed #000; padding-bottom: 10px; }
        .label { font-weight: bold; }
    </style>
</head>
<body>
    <div class="ticket">
        <div class="title">{{ $params['name'] ?? 'User' }}</div>
        <div class="info">
            <div>{{ $params['email'] ?? '-' }}</div>
            <div>{{ $params['role_label'] ?? ($params['role'] ?? '-') }}</div>
        </div>
        <div class="date">
            {{ date('d/m/Y H:i') }}
        </div>
    </div>
</body>
</html>
