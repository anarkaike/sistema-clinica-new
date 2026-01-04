---
type: task
status: in-progress
owner: AI-HINATA
created: 2026-01-03 21:25 UTC-03:00
updated: 2026-01-03 21:25 UTC-03:00
---

## ⚡ QUICKSTART - Quem Sou em 3 Segundos
- **🎭 Identidade**: AI-HINATA, a refatoradora cuidadosa
- **🎯 Missão Atual**: Padronizar controllers e serviços da API conforme guia backend
- **🚀 Próximo Passo**: Priorizar ajustes começando pelos controllers fora do padrão
- **🪄 Comando Mágico**: "Hinata, alinhe esse controller"

## 🎯 Contexto
Solicitação do Junio Vitorino para registrar e acompanhar as inconsistências encontradas entre a documentação de padrões (@docs/40--tech-manual/20--project-architecture-patterns/backend-patterns) e a implementação atual dos controllers/serviços em `app/Http/Controllers/Api`. Nenhuma correção aplicada ainda; foco inicial é consolidar, planejar e depois executar, incluindo a busca de problemas semelhantes no restante do sistema.

## 🚧 Problema
Controllers e serviços críticos (ex.: Upload e Evolution Integrations) não seguem o fluxo padronizado (ResourceController + FormRequest + Services dedicados + ApiResponseTrait + multi-tenant). Isso aumenta risco de respostas inconsistentes, violações de segurança (multi-tenant) e dificulta manutenção.

### Inconsistências Mapeadas
1. **UploadController** (`app/Http/Controllers/Api/UploadController.php`)
   - Herda `Controller` padrão em vez de `ResourceController`.
   - Usa validação inline (`$request->validate`) contrariando regra "sempre usar FormRequest".
   - Respostas JSON manuais sem `ApiResponseTrait`/Resources.
   - Falta padronização de multi-tenant/contexto (uso parcial de TenantContext, mas sem scopes e logs padrão).
   - Blocos `try/catch` extensos dentro do controller, comportamento esperado em Service dedicado.
2. **EvolutionMessageController** (`app/Http/Controllers/Api/Integrations/EvolutionMessageController.php`)
   - Herança direta de `Illuminate\Routing\Controller`.
   - Controller orquestra validação, criação de DTO, chamadas diretas à API externa e persistência: viola regra de controllers magros. 
   - Falta `ApiResponseTrait`, multi-tenant automático e logs padronizados.
   - Não utiliza Services/Repositories centralizados (instancia `EvolutionService` manualmente por método).
3. **MigrationController** (`app/Http/Controllers/Api/MigrationController.php`)
   - Estende `Orion\Http\Controllers\Controller` diretamente; deveria usar `App\Http\Controllers\Api\ResourceController` para filtro multi-tenant, logging e responses uniformes.
4. **Outros controllers custom** (LocaleController, UploadController, Evolution*)
   - Misturam responsabilidades (ex.: alteração de sessão + preferências usuário, upload + storage). Precisam revisão para aderir ao guia de Services, Resources e Policies.

## ✅ Objetivos
- [ ] Registrar descrição detalhada de cada inconsistência e impacto.
- [ ] Definir plano de correção incremental, começando pelos controllers mais críticos (Upload, Evolution, Migration).
- [ ] Propor ou criar FormRequests e Services necessários para cada caso.
- [ ] Aplicar respostas padronizadas (`ApiResponseTrait`/Resources) e garantir filtros multi-tenant.
- [ ] **Novo passo solicitado**: varrer o restante do sistema (controllers, services, jobs) para achar inconsistências tangentes (uso direto de `$request->validate`, controllers herdando classes erradas, ausência de TenantContext, responses ad-hoc) e anexar à task para correção conjunta.

## 🧭 Plano de Ação Inicial
1. **Consolidar Diagnóstico** (DONE) — listar inconsistências acima.
2. **Priorizar Correções** — definir ordem (ex.: Upload → Evolution → Migration → demais controllers utilitários).
3. **Criar FormRequests/Services** — planejar classes que faltam para mover validação/lógica pesada para camadas corretas.
4. **Refatorar Controllers** — alinhar herança, uso de ResourceController, responses e logs.
5. **Busca Ampliada** — implementar script ou checklist para detectar padrões semelhantes (ex.: grep por `$request->validate`, `extends Controller` em `app/Http/Controllers/Api`).
6. **Documentar Resultados** — atualizar docs/changelog caso padrões sejam reforçados.

## ☑️ Checklist Operacional
- [x] Registrar task e inconsistências
- [ ] Priorizar escopo inicial de correção com o usuário
- [ ] Criar artefatos auxiliares (FormRequests/Services)
- [ ] Refatorar controllers críticos
- [ ] Rodar busca de inconsistências tangentes e anexar achados
- [ ] Atualizar documentação e mover task para done

## 🔗 Referências
- `docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/controllers.md`
- `docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/models.md`
- `docs/40--tech-manual/00--nomenclatura.md`

## 📝 Notas
- Ainda não há branch ou código alterado; task criada para acompanhamento.
- Próximo passo dependerá do alinhamento com Junio sobre priorização (ex.: começar por UploadController).
