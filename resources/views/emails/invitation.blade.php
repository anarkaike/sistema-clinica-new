<div style="font-family: system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif; color:#111;">
  <h2 style="margin:0 0 8px 0;">Você foi convidado(a)</h2>
  <p style="margin:0 0 8px 0;">Você recebeu um convite para acessar <strong>{{ $businessName }}</strong>@if($roleName) como <strong>{{ $roleName }}</strong>@endif.</p>
  <p style="margin:0 0 12px 0;">Clique no botão abaixo para concluir seu cadastro e definir sua senha.</p>
  <p style="margin:0 0 16px 0;">
    <a href="{{ $inviteUrl }}" style="display:inline-block;background:#2563eb;color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none;">Aceitar convite</a>
  </p>
  <p style="margin:0; font-size:12px; color:#555;">Se você não esperava este convite, ignore este e-mail. O link expira automaticamente.</p>
</div>
