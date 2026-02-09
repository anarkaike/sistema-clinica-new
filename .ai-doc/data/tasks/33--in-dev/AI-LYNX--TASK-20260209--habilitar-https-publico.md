---
type: task
status: pending_triage
priority: medium
owner: AI-LYNX (sistema-clinica-new)
start_date: 2026-02-09
---

## 🎯 Contexto
Habilitar HTTPS público (porta 443) para HMG/PROD, com redirects HTTP->HTTPS e TLS via Let's Encrypt, mantendo Tailscale para acessos privados.

## 🗺️ Mapa de Contexto do Projeto

**📚 Documentação Relacionada:**
- docs/README.md — padrão de documentação.

**🔬 Análises Prévias:**
- (n/a)

**📋 Tasks Relacionadas:**
- (n/a)

**💻 Arquivos de Código Principais (Foco):**
- /root/projects/conf/nginx-proxy.conf — vhosts e TLS.
- /root/projects/nginx-simple-proxy.yml — compose do proxy.

## ✅ Passo a Passo (Checklist)
- [ ] Verificar certificados montados em /root/projects/letsencrypt.
- [ ] Liberar porta 443 pública (stop tailscaled ou realocar).
- [ ] Subir nginx-proxy em 80/443.
- [ ] Validar HTTPS em HMG/PROD.
- [ ] Registrar padrão para novos serviços públicos.

## 🧪 Definição de Pronto (DoD)
- HTTPS ativo em HMG/PROD com resposta 200/302.
- HTTP redireciona para HTTPS.
- Proxy em 80/443 sem conflitos.
- Registro do padrão feito em docs/README.md ou guideline específico.

## 🔄 Sincronização ClickUp
**ClickUp ID:** 868hdtyr9
**Status ClickUp:** backlog
**Última sincronização:** 2026-02-09T11:34:18.923Z
**URL:** https://app.clickup.com/t/868hdtyr9

---

