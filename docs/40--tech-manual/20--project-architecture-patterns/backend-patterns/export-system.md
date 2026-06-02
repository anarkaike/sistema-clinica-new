---
title: Sistema de Exportação (Adapter Pipeline)
subtitle: Backend Patterns
description: Pipeline de exportação baseado em Adapters para gerar PDF, PNG, HTML e Markdown a partir de templates.
author: Architecture Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Backend Patterns](README.md) > Sistema de Exportação

# 🖨️ Sistema de Exportação (Adapter Pipeline)

**Um ponto de entrada único (`ExportService`) transforma um documento lógico (comanda, relatório, ficha) em múltiplos formatos de saída — PDF A4, PDF ticket, PNG, HTML (e-mail/preview), Markdown (WhatsApp) — via o padrão Adapter.**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Responsável**: Architecture Chapter

---

> 🔗 **Relacionados**: [Design Patterns (Adapter)](../design-patterns/README.md) • [Flysystem S3](../../../../55--tech-stack/flysystem-s3.md) • [i18n](../../../i18n.md)

## 🎯 Visão Geral

```mermaid
flowchart LR
    REQ[ExportRequest] --> SVC[ExportService.handle]
    SVC -->|match target| AD{ExportAdapterInterface}
    AD --> A1[PdfA4Adapter]
    AD --> A2[PdfTicketAdapter]
    AD --> A3[BrowsershotAdapter]
    AD --> A4[ImagePngAdapter]
    AD --> A5[HtmlEmailAdapter]
    AD --> A6[HtmlPreviewAdapter]
    AD --> A7[MarkdownWhatsappAdapter]
    AD --> RES[ExportResult]
    A1 & A2 & A3 & A4 -.armazena.-> S3[(ExportStorageService · S3)]
    SVC --- TPL[TemplateResolver]
```

## 🧩 Peças

| Componente | Papel |
| :--- | :--- |
| `App\Exports\ExportRequest` | DTO de entrada: `type`, `key`, `target` (enum), `params`, `businessId`, `locale`, `options` |
| `App\Exports\ExportTarget` (enum) | Formatos: `pdf_a4`, `pdf_ticket`, `pdf_browsershot`, `html_email`, `markdown_whatsapp`, `image_png`, `html_preview` |
| `App\Exports\ExportService` | Orquestrador: define locale, resolve o adapter por `target` (match), chama `render()` e normaliza o nome |
| `App\Exports\ExportAdapterInterface` | Contrato único: `render(ExportRequest): ExportResult` |
| `App\Exports\Adapters\*` | 7 adapters concretos (um por `target`) |
| `App\Exports\ExportResult` | Saída: `mime`, `filename`, `contents`, `meta`, `url` |
| `App\Exports\TemplateResolver` | Resolve o template (HTML/Blade) a partir do `ExportRequest` |
| `App\Exports\Services\ExportStorageService` | Persiste artefatos (PDF/PNG) — `store()` em disco (default `s3`), `generatePath(businessId, filename)` |

## 🔄 Fluxo

```php
$result = app(ExportService::class)->handle(new ExportRequest(
    type: 'sale', key: 'sale-123', target: ExportTarget::PDF_A4,
    params: [...], businessId: $businessId, locale: 'pt-BR',
));
// $result->mime, ->filename, ->contents, ->url (quando armazenado em S3)
```

1. `ExportService::handle()` aplica `App::setLocale($req->locale)`.
2. `resolveAdapter()` faz `match ($req->target)` → instancia o adapter (injetando `TemplateResolver` e/ou `ExportStorageService` conforme necessidade).
3. O adapter renderiza: adapters de HTML/Markdown produzem conteúdo inline; adapters de PDF/PNG renderizam (incl. **Browsershot** para fidelidade visual) e podem **armazenar em S3** via `ExportStorageService`, retornando `url`.
4. `ExportResult` carrega `meta['target']` para rastreio.

## 🔒 Regras & Boas Práticas

1. **Um adapter por formato**: adicionar um novo formato = novo `case` no enum + novo Adapter implementando `ExportAdapterInterface` + entrada no `match` do `ExportService`. **Não** ramifique formato dentro de um adapter existente.
2. **Locale-aware**: o locale do `ExportRequest` define a renderização (datas, textos) — ver [i18n](../../../i18n.md).
3. **Tenant-aware no storage**: `generatePath(businessId, ...)` segrega artefatos por tenant.
4. **Conteúdo vs URL**: adapters inline retornam `contents`; adapters que armazenam retornam também `url` (S3) — o consumidor escolhe entre baixar bytes ou referenciar a URL.
5. **Templates centralizados** no `TemplateResolver` (evita HTML disperso nos adapters).

## 🧪 Extensão

Para um novo destino (ex.: `xlsx`): adicione `ExportTarget::XLSX`, crie `XlsxAdapter implements ExportAdapterInterface` e registre no `match`. Nenhum chamador existente muda.

---

> 🔗 **Veja também**: [Integrations · Mail](integrations-mail.md) (envio de e-mail usa HTML export) • [Flysystem S3](../../../../55--tech-stack/flysystem-s3.md)
