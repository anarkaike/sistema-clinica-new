---
title: Adaptar Scripts VPS para Ambiente Local macOS
owner: AI-ORION
status: pending_triage
created: 2026-02-08
---

## Objetivo
Configurar setup completo multi-ambiente com Docker/Sail, SSL Let's Encrypt, e testes end-to-end para 3 subdomínios em produção VPS.

## Contexto Descoberto
- Scripts VPS localizados em `/scripts/vps/` para automação
- Necessidade de setup multi-ambiente:
  - **DEV**: https://dev.alphaclinics.servinder.com.br → /root/projects/dev/sistema-clinica-new
  - **HMG**: https://hmg.alphaclinics.servinder.com.br → /root/projects/hmg/sistema-clinica-new  
  - **PROD**: https://alphaclinics.servinder.com.br → /root/projects/prod/sistema-clinica-new
- Requisitos: Docker + Sail + SSL Let's Encrypt + testes completos

## Checklist
- [ ] Verificar estrutura atual dos projetos (dev/hmg/prod)
- [ ] Criar configuração Docker Compose multi-serviço
- [ ] Configurar Sail para cada ambiente
- [ ] Setup Nginx Proxy Manager + SSL Let's Encrypt
- [ ] Configurar bancos de dados separados por ambiente
- [ ] Setup Redis cluster para cache
- [ ] Implementar testes automatizados E2E
- [ ] Criar documentação completa em /docs
- [ ] Validar acesso, login, navegação, API, banco, cache
- [ ] Documentar troubleshooting e manutenção

## Diferenças Identificadas
- **Paths**: `/var/www/sistema-clinica` → `/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new`
- **Usuário**: `www-data` → usuário local macOS
- **Comandos**: paths absolutos Linux → macOS (`/usr/bin/` vs `/usr/local/bin/`)
- **Permissões**: diferentes entre Linux e macOS

## Próximos Passos
1. Criar versão macOS do bootstrap
2. Testar instalação de dependências
3. Executar build e testes smoke
4. Validar funcionamento da aplicação

## Notas de Execução
- 2026-02-09 04:41 UTC+01:00: Tentativa de conexão com Nave-Mãe e falha no handshake. `npm run ops -- network config` OK; `npm run ops -- network connect` falhou ("fetch failed").

## 🔄 Sincronização ClickUp
**ClickUp ID:** 868hdtyrb
**Status ClickUp:** backlog
**Última sincronização:** 2026-02-09T11:14:03.640Z
**URL:** https://app.clickup.com/t/868hdtyrb

---

