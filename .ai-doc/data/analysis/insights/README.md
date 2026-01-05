# 📡 Insights em Tempo Real

Repositório para consolidar eventos que alimentam o motor de aprendizado contextual.

## 🔗 Fontes de dados previstas
1. **CI/CD** – resultados de pipelines (`npm run test`, Playwright, PHPUnit) + métricas de build.
2. **Logs de aplicação** – erros críticos do Laravel (via Laravel Boost) e traces de serviços externos.
3. **ClickUp / Tasks** – status das tasks estratégicas para cruzar com falhas recorrentes.
4. **Scanners do módulo ___analysis** – lint, segurança, checagens arquiteturais locais.

## 🗂️ Estrutura proposta
- `events/` – eventos normalizados (JSON) vindos das fontes acima.
- `insights.json` – visão agregada com heurísticas (riscos, tendências, alertas).
- `README.md` (este arquivo) – convenções e rotinas de sincronização.

## 🔄 Rotina mínima
1. Coletar eventos das fontes e armazenar em `events/<data>-<fonte>.json`.
2. Registrar novos eventos com o CLI (`node .ai-doc/kernel/scripts/analysis/insights-add-event.mjs --source ...`) ou manualmente.
3. Executar o watcher (`node .ai-doc/kernel/scripts/analysis/insights-watcher.mjs`) para atualizar `insights.json`.
3. Consultar `insights.json` antes de priorizar tasks ou rodar scanners.
4. Registrar aprendizados relevantes em `.ai-doc/data/memory/user-preferences.md` ou `project-state` quando necessário.

### Parâmetros esperados em cada evento
```jsonc
{
  "source": "ci|logs|tasks|analysis|custom",
  "type": "string identificando a subfonte ex.: tests, build, architecture-drift",
  "severity": "info|low|medium|high|critical",
  "message": "Descrição curta",
  "timestamp": "ISO string",
  "metadata": { "livre": "para contexto adicional" }
}
```

Eventos podem ser únicos (objeto) ou arrays no arquivo JSON. O watcher normaliza severidade e adiciona `origin` indicando o arquivo origem.

## ✅ Checklist antes de rodar o watcher
- [ ] CI/CD mais recente finalizado.
- [ ] Logs críticos exportados (Laravel Boost).
- [ ] Tasks sincronizadas com ClickUp (`npm run ai:clickup-merge -- scan`).
- [ ] Scanners de análise executados (`npm run ai:analysis:scan`).
- [ ] Eventos adicionados/atualizados em `events/` (via CLI ou importadores automáticos).

## 🧰 Ferramentas auxiliares
- `node .ai-doc/kernel/scripts/analysis/insights-add-event.mjs --source ci --type tests --severity high --message "Playwright falhou" --metadata '{"suite":"dashboard"}'` → Registra evento (arquivo determinado por data + fonte).
- `node .ai-doc/kernel/scripts/analysis/insights-watcher.mjs` → Consolida eventos e gera `insights.json`.
- `node .ai-doc/kernel/scripts/analysis/insights-recommend.mjs [--format=json]` → Lê `insights.json`, extrai alertas críticos e imprime plano de ação sugerido (Markdown por padrão).
- GitHub Actions (exemplo em `.github/workflows/insights.yml`) executa `ai:insights:add-event` e `ai:insights:watch` automaticamente a cada run (manual ou agendada) e publica `insights.json` como artifact.

### Recomendações proativas
- Execute `npm run ai:insights:recommend` após o watcher para gerar um sumário rápido com:
  - Overall risk e timestamp da última consolidação.
  - Alertas de severidade `high`/`critical`.
  - Ações automatizadas (ex.: abrir task de incident response, desbloquear tasks bloqueadas).
- Use `--format=json` para integrar com outros scripts (ex.: publicar no BREAK-ROOM ou acionar criação automática de tasks).
- Integração futura sugerida: adicionar um passo em `.github/workflows/insights.yml` para publicar o output como comentário ou artefato.

## 📌 Próximos passos sugeridos
1. Criar coletores automáticos (scripts ou MCP) para popular `events/` a partir das fontes mapeadas.
2. Integrar o resultado de `insights.json` a dashboards (`___reports`) e ao `project-state`.
3. Habilitar alertas em tempo real (ex.: workflow no ClickUp) quando `overall_risk` atingir `high` ou `critical`.
4. Conectar o CLI a pipelines (CI, Laravel Boost, ClickUp) para geração automática de registros (workflow base disponível em `.github/workflows/insights.yml`).
