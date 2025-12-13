<div style="font-family: system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif; color:#111;">
  <h2 style="margin:0 0 8px 0;">{{ __('passwords.reset_email_title') }}</h2>
  <p style="margin:0 0 8px 0;">{{ __('passwords.reset_email_greeting', ['user' => $userName]) }}</p>
  <p style="margin:0 0 8px 0;">{{ __('passwords.reset_email_business', ['business' => $businessName]) }}</p>
  <p style="margin:0 0 12px 0;">{{ __('passwords.reset_email_instructions') }}</p>
  <p style="margin:0 0 16px 0;">
    <a href="{{ $resetUrl }}" style="display:inline-block;background:#2563eb;color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none;">{{ __('passwords.reset_button') }}</a>
  </p>
  <p style="margin:0; font-size:12px; color:#555;">{{ __('passwords.reset_email_footer') }}</p>
</div>

