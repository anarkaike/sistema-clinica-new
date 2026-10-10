---
title: Telemetria & Insights (InsightsRecorder + Log Tap)
subtitle: Backend Patterns
description: Pipeline de observabilidade que registra eventos de domínio/erro em arquivos de insights e enriquece logs via tap.
author: Architecture Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Backend Patterns](README.md) > Telemetria & Insights

# 📡 Telemetria & Insights

**Um gravador leve (`InsightsRecorder`) persiste eventos estruturados (origem, tipo, severidade, mensagem, metadados) em arquivos JSON diários, alimentando dashboards e a análise por IA. Um log tap enriquece os registros do Monolog.**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Responsável**: Architecture Chapter

---

> 🔗 **Relacionados**: [AI Log Processor](ai-log-processor.md) • [Finance Outbox](finance-outbox.md) • [Pipelines de IA](../../../41--ia/README.md)

## 🎯 Visão Geral

| Peça | Local | Papel |
| :--- | :--- | :--- |
| `InsightsRecorder` | `app/Services/Telemetry/InsightsRecorder.php` | Registra eventos estruturados em arquivos de insights |
| `AiLogProcessorTap` | `app/Logging/Taps/AiLogProcessorTap.php` | Tap de canal: adiciona um *processor* ao Monolog para enriquecer registros |
| `config/insights.php` | config | `enabled`, `events_path`, `default_source` |

## 🧩 `InsightsRecorder::record()`

```php
public function record(
    string $source, string $type, string $severity, string $message, array $metadata = []
): void
```

- **No-op seguro**: se `config('insights.enabled')` for falso ou `events_path` vazio, retorna sem efeito.
- **Persistência**: agrupa eventos em `"{events_path}/{Ymd}-{source-slug}.json"` (um arquivo por dia/origem), criando o diretório se necessário; faz append no array e regrava com `JSON_PRETTY_PRINT|JSON_UNESCAPED_UNICODE`.
- **Tolerante a falhas**: erros de escrita viram `Log::warning` (`[InsightsRecorder]`), nunca quebram o fluxo de negócio.

**Estrutura do evento**: `source`, `type`, `severity`, `message`, `timestamp` (ISO-8601), `metadata`.

### Uso típico
```php
app(InsightsRecorder::class)->record(
    source: 'finance.outbox',
    type: 'dispatch_failed',
    severity: 'error',
    message: 'Handler X falhou após N tentativas',
    metadata: ['outbox_id' => $id, 'attempts' => $n],
);
```

## 🪵 `AiLogProcessorTap`

Tap de canal de log (registrado em `config/logging.php` via `tap`): no `__invoke(Logger $logger)` percorre os handlers e faz `pushProcessor(...)` para enriquecer cada `record` (contexto adicional) antes da escrita. É o elo entre os logs do Laravel e o **[AI Log Processor](ai-log-processor.md)** (inspeção/diagnóstico assistido por IA).

## 🔒 Regras & Boas Práticas

1. **Telemetria não quebra negócio**: toda gravação é best-effort (guards + `try/catch`). Nunca dependa do retorno de `record()`.
2. **Eventos estruturados, não strings**: use `type`/`severity`/`metadata` consistentes para permitir agregação posterior.
3. **`source` por contexto** (ex.: `finance.outbox`, `agenda`, `mercadopago`) — vira o slug do arquivo diário e facilita o roteamento.
4. **Configuração só via `config/insights.php`** (nunca `env()` direto — ver convenções do projeto).
5. **Privacidade**: não registre segredos/credenciais em `metadata`.

> [!NOTE]
> O destino atual é o **filesystem** (arquivos JSON diários), consumido por scripts de dashboard/IA. Migrar para um sink durável (tabela/serviço) é um ponto de extensão natural quando o volume crescer.

---

> 🔗 **Veja também**: [AI Log Processor](ai-log-processor.md) • [Error Handling](error-handling.md) • [Pipelines de IA](../../../41--ia/README.md)
