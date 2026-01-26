<!doctype html>
<html lang="{{ app()->getLocale() }}">
<head>
  <meta charset="utf-8">
  <title>{{ __('appointments.createTitle') }}</title>
  <style>
    body { font-family: Inter, system-ui; margin: 8px; width: 320px; }
    h1 { font-size: 16px; margin: 0 0 6px 0; }
    p { margin: 0 0 8px 0; color: #333; }
    .line { border-top: 1px dashed #999; margin: 8px 0; }
    .small { font-size: 12px; }
  </style>
  </head>
  <body>
    <h1>{{ __('appointments.createTitle') }}</h1>
    <p class="small">{{ __('appointments.createSubtitle') }}</p>
    <div class="line"></div>
    <p class="small"><strong>{{ __('appointments.title') }}</strong></p>
    <p class="small">{{ __('appointments.subtitle') }}</p>
  </body>
</html>
