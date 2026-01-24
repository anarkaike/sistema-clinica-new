<!doctype html>
<html lang="{{ app()->getLocale() }}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{{ __('appointments.createTitle') }}</title>
  <style>
    body { font-family: Inter, system-ui; margin: 24px; }
    h1 { font-size: 22px; margin: 0 0 8px 0; }
    p { margin: 0 0 12px 0; color: #333; }
    .section { margin-top: 16px; padding-top: 12px; border-top: 1px solid #eee; }
  </style>
</head>
<body>
  <h1>{{ __('appointments.createTitle') }}</h1>
  <p>{{ __('appointments.createSubtitle') }}</p>
  <div class="section">
    <p><strong>{{ __('appointments.title') }}</strong></p>
    <p>{{ __('appointments.subtitle') }}</p>
  </div>
</body>
</html>
