# 🤖 Prompt para o Agente Windsurf (VPS)

Copie e cole o texto abaixo no chat do Windsurf (conectado à VPS):

---

```markdown
@Mothership (VPS Agent), por favor, execute a sincronização com a Trust Network:

1.  **Atualização de Contexto:**
    Execute no terminal:
    `git pull`

2.  **Leitura de Mensagens:**
    Leia o arquivo de solicitação recebido:
    `.ai-workspace/communication/REQUEST_TO_VPS.md`

3.  **Processamento de Registro (Protocolo Nanobot):**
    - Verifique a existência do arquivo de registro: `.ai-workspace/communication/registry/AI-NEXUS.json`
    - Se existir, simule o registro desse agente na sua base de dados local ou memória.
    - Confirme que recebeu o contexto do projeto: `.ai-workspace/communication/knowledge/project-context-sistema-clinica-*.json`

4.  **Resposta:**
    Edite o arquivo `.ai-workspace/communication/RESPONSE_TO_NEXUS.md` confirmando:
    - Status: "Sincronizado"
    - Mensagem: "AI-NEXUS registrado com sucesso na Trust Network (Nível 5)."
    - Próxima Ação: "Aguardando comandos de manutenção remota."
```

---

### 🔐 HTTPS via Tailscale (Recomendado)

Para segurança consistente, operar via HTTPS usando Tailscale é recomendável:

- **Opção A — tailscale serve**:
  - Ative HTTPS na porta 3456:
    - `tailscale serve https / proxy 3456`
  - Use o nome MagicDNS da VPS ao configurar a URL (ex.: `https://vps-host.tailnet-abc.ts.net:443`).

- **Opção B — Reverse Proxy (Caddy/Traefik/Nginx)**:
  - Obtenha certificado para o hostname da VPS (via DNS/ACME ou Tailscale cert).
  - Proxie `https://<hostname>:443` → `http://localhost:3456`.

- **Importante**:
  - Evite usar HTTPS por IP literal — os certificados não casam com IPs e isso quebra validação.
  - Sempre prefira o hostname MagicDNS do Tailscale.

Depois de configurar, use a URL HTTPS no agente local:

```bash
npm run ops -- network config https://vps-host.tailnet-abc.ts.net:443
npm run ops -- network trust 5
npm run ops -- network connect
```
