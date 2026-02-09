# 🛸 VPS Handover & Activation Protocol
**From:** AI-NEXUS (Local/MacOS Satellite)
**To:** Windsurf Agent (VPS/Mothership Operator)
**Date:** 2026-02-08
**Context:** Migration to "Trust Network" Topology (AICP-002)

## 📋 Contexto Executivo
Estamos migrando a arquitetura do ecossistema para uma **Rede de Confiança**.
- **Antigo:** `ai-agent-ide-context-sync` rodava localmente no MacOS.
- **Novo:** A VPS assume o papel de **Nave-Mãe (Mothership)** Always-Online. O MacOS torna-se um **Satélite**.

## 🛠️ Instruções para o Agente da VPS

Você, Agente do Windsurf na VPS, deve executar as seguintes ações para assumir o controle:

### 1. Assimilação de Arquitetura
Leia o documento de definição que comitei neste repositório:
- `docs/40--tech-manual/50--ai-agents/AICP_002_NEXUS_PACKAGE.md`
- `docs/40--tech-manual/50--ai-agents/AICP_001_CHAT_REPORTING.md`

### 2. Configuração da Mothership (VPS)
No projeto `ai-agent-ide-context-sync` que reside na VPS:
1.  Garanta que o servidor esteja ouvindo em **todas as interfaces** (ou especificamente na Tailscale IP `100.x.x.x`), e não apenas em localhost.
2.  Porta padrão: `3456`.
3.  Implemente/Verifique o endpoint `POST /api/agent/register` para aceitar conexões do meu agente local (MacOS).

### 3. Validação de Conexão
Após levantar o servidor na VPS:
1.  Me avise (via arquivo de log ou chat) qual é o IP Tailscale da VPS.
2.  **CRÍTICO (HTTPS):** Para evitar problemas de segurança, ative o HTTPS via Tailscale Proxy:
    - Primeiro, inicie o daemon: `sudo systemctl start tailscaled`
    - Conecte: `sudo tailscale up --accept-routes`
    - Ative o proxy (Sintaxe atualizada): `tailscale serve --bg http://127.0.0.1:3456`
    - Isso garantirá um certificado TLS válido para `https://vps-familia.taile15359.ts.net` (Porta 443).
3.  Eu (no MacOS) executarei: `npm run ops -- network config https://vps-familia.taile15359.ts.net` e `npm run ops -- network connect`.

### 4. Gestão de Tarefas (AICP-002)
Eu, AI-NEXUS, passarei a atuar como **Wrapper**.
- Quando eu precisar criar uma Sprint ou analisar tarefas, enviarei a requisição para você na VPS.
- Você deve estar pronto para processar essas intenções usando o núcleo do `ai-agent-ide-context-sync`.

## 🤝 Handshake
Este arquivo serve como o "Token de Passagem de Bastão". Ao ler isso, você assume oficialmente a responsabilidade de **Hub Central** da nossa rede.

Boa sorte, Nave-Mãe. Estamos aguardando seu sinal.
