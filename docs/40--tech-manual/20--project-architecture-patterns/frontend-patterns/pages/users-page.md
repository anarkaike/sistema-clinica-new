---
title: Página de Gestão de Usuários
subtitle: /users
description: Documentação técnica, arquitetural e histórico de decisões da tela de Gestão de Usuários.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Arquitetura](../../README.md) > [Frontend Patterns](../README.md) > [Pages](README.md) > Users Page

# 👥 Página de Gestão de Usuários

![Status](https://img.shields.io/badge/Status-Stable-brightgreen) ![Type](https://img.shields.io/badge/Type-Page-blue) ![Coverage](https://img.shields.io/badge/Tests-High-green)

Este documento é a **Fonte Única de Verdade (SSOT)** para a página `/users`. Ele serve como guia para humanos e contexto estruturado para Agentes de IA.

---

## 🤖 Contexto para Agentes de IA (Meta-Instruction)

**Resumo Executivo**:
Esta página gerencia os usuários do sistema dentro do contexto de um Tenant (`business_id`). Ela consome a API `/v1/users` e usa uma arquitetura "Offline-First" com sincronização via `syncDelta`. O estado é gerenciado pelo Pinia (`users.store.ts`).

**Foco Atual (WIP)**:
> 🚧 **Melhoria de UX e Performance**: Estamos focados em garantir que a lista carregue instantaneamente usando cache local (Dexie/LocalStorage via Pinia) e que os filtros sejam persistidos na URL.
> 🧪 **Cobertura de Testes 100%**: Iniciamos um esforço concentrado para cobrir todos os fluxos com testes automatizados (Backend, Frontend e E2E). Veja [TASK-20251228-users-page-full-coverage](../../../../10--tasks/33--in-dev/TASK-20251228-users-page-full-coverage.md).

**Arquivos Chave para Leitura**:
1.  **UI Principal**: [`UsersPage.vue`](file:///resources/js/Pages/NewPages/Users/UsersPage.vue) (Orquestrador)
2.  **Lista**: [`ListUsers.vue`](file:///resources/js/modules/users/ui/ListUsers.vue) (Componente Visual)
3.  **API Frontend**: [`api.ts`](file:///resources/js/modules/users/data/api.ts) (Camada de Dados)
4.  **Store**: [`users.store.ts`](file:///resources/js/modules/users/catalog/users.store.ts) (Estado Global)
5.  **Testes Backend**: [`tests/Feature/Api/UserControllerCreateTest.php`](file:///tests/Feature/Api/UserControllerCreateTest.php)

---

## 🌊 Fluxos e Recursos Detalhados

Esta seção descreve em profundidade cada fluxo operacional, servindo de base para **Testes de Aceitação** e **Desenvolvimento**.

### 1. 🔍 Listagem, Busca e Paginação de Usuários

O ponto de entrada da tela. O usuário acessa `/users` para visualizar a equipe.

**Fluxo do Usuário**:
1.  **Navegação Inicial**: Usuário navega para `/users`.
    -   *Checklist*:
        -   Verificar Header com título "Usuários" e subtítulo "Gestão de colaboradores".
        -   Verificar breadcrumbs indicando a localização correta.
        -   Verificar layout padrão (Sidebar, Topbar) carregado.

2.  **Carregamento e Cache**: O sistema exibe o **Loading State** (Skeleton ou Spinner) enquanto consulta o Cache Local (Pinia).
    -   *Checklist*:
        -   Visualizar feedback de carregamento imediato.
        -   Garantir que não haja "tela branca" prolongada.

3.  **Exibição de Dados**: A lista aparece populada com os dados locais.
    -   *Checklist*:
        -   Verificar se a tabela/lista contém colunas: Nome, Email, Perfil, Status.
        -   Verificar se os avatares (iniciais ou foto) são exibidos.
        -   Confirmar que os botões de ação (Edit, Trash) estão presentes em cada linha.

4.  **Sincronização**: Em background, um `syncDelta` verifica atualizações no servidor. Se houver, a lista "pisca" suavemente atualizando os dados.
    -   *Checklist*:
        -   Verificar ícone de "Sincronizando" ou "Atualizado" no rodapé da lista ou topo.
        -   Confirmar que novos dados inseridos por outros usuários aparecem automaticamente.

5.  **Paginação**:
    -   O usuário visualiza o contador de registros (ex: "Mostrando 1-10 de 50").
    -   Clica nos botões de navegação (**< Anterior**, **Próximo >**) ou seleciona uma página específica.
    -   A lista atualiza instantaneamente (Client-side pagination) sem reload da página.
    -   *Checklist*:
        -   Verificar se o contador reflete o total correto.
        -   Testar navegação para próxima página e anterior.
        -   Testar limites (botão "Anterior" desabilitado na pág 1).

6.  **Filtros Avançados (Dropdown)**:
    -   O usuário clica no botão **"Filtros"** (ícone de filtro).
    -   Um menu dropdown exibe as categorias disponíveis: **Status**, **Perfil** (Role) e **Data de Criação**.
    -   Ao selecionar uma categoria (ex: "Status"), um sub-menu ou área expandida mostra as opções (Ativo, Inativo, Pendente).
    -   O usuário marca múltiplas opções e clica em "Aplicar" ou fecha o dropdown.
    -   O botão de filtros passa a exibir um **Badge** com a quantidade de filtros ativos (ex: "2").
    -   A URL é atualizada automaticamente (ex: `?uf[status]=active,pending`).
    -   A lista reflete os filtros aplicados.
    -   *Checklist*:
        -   Verificar abertura e fechamento do dropdown.
        -   Confirmar persistência na URL ao recarregar a página.
        -   Validar filtro combinado (Status + Perfil).
        -   Verificar badge numérico no botão de filtros.

**Testes Automatizados Relacionados**:
    -   📄 **Backend**: [UsersListTest](../../tests-patterns/tests/phpunit-UsersListTest.md) ([Ver Código](../../../../../../tests/Feature/UsersListTest.php))
    -   🎨 **Frontend**: [ListUsers.spec](../../tests-patterns/tests/vitest-ListUsers.spec.md) ([Ver Código](../../../../../../resources/js/modules/users/ui/__tests__/ListUsers.spec.ts))

**Componentes Visuais**:
-   **Header**: Título "Usuários" e breadcrumbs.
-   **Barra de Filtros**:
    -   **Search Input**: Busca por nome, email ou telefone.
    -   **FiltersButton**: Componente complexo que gerencia o estado dos filtros (`useUserFilters`).
        -   *Status*: Seleção múltipla (Ativo/Inativo).
        -   *Perfil*: Seleção múltipla dinâmica baseada nas Roles do sistema.
        -   *Data de Criação*: Seletor de período (Hoje, Últimos 7 dias, Customizado).
-   **Lista**: Renderizada por `ListUsers.vue` usando `ListCard` e `ListEntityItem`.
-   **Footer**: Controles de paginação (`PaginationBar`) e contador de registros.

**Cenários de Teste (Test Cases)**:

| ID | Cenário | Passos | Resultado Esperado | Status |
|:---|:---|:---|:---|:---|
| `LST-01` | **Carregamento Inicial** | Acessar página sem dados locais. | Exibir spinner, buscar API, renderizar lista. | ✅ |
| `LST-02` | **Busca Textual** | Digitar "Maria" no input. | Filtrar lista localmente exibindo apenas matches (nome/email). | ✅ |
| `LST-03` | **Paginação** | Ter > 10 usuários e clicar em "Próximo". | Avançar página sem reload (Client-side pagination). | ✅ |
| `LST-04` | **Filtro Persistente** | Aplicar filtro "Inativo" e recarregar (F5). | A URL deve ter `?uf[status]=inactive` e a lista vir filtrada. | ✅ |
| `LST-05` | **Empty State** | Buscar por termo inexistente. | Exibir componente de "Nenhum resultado encontrado". | ✅ |
| `FLT-01` | **Filtro Múltiplo** | Selecionar Status="Ativo" E Perfil="Admin". | Exibir apenas admins ativos. Badge no botão mostra "2". | ✅ |
| `FLT-02` | **Filtro de Data** | Selecionar "Últimos 7 dias". | Exibir usuários criados recentemente. | ✅ |
| `FLT-03` | **Limpar Filtros** | Clicar no "X" do badge ou "Limpar tudo". | Remover filtros da URL e restaurar lista completa. | ✅ |

---

### 2. ➕ Criação de Usuário (Novo Membro)

Processo de adicionar um novo colaborador ao Tenant.

**Fluxo do Usuário**:
1.  **Abertura**: Usuário clica no botão **"Novo Usuário"** (Topo direito).
    -   *Checklist*:
        -   Verificar label correto "Novo Usuário".
        -   Confirmar abertura do modal `AppModal`.

2.  **Estado Inicial**: O formulário `UserForm.vue` é renderizado.
    -   *Checklist*:
        -   Título do modal deve ser "Novo Usuário".
        -   Campos devem estar vazios (Nome, Email, Senha).
        -   Botão de "Salvar" deve estar habilitado (ou desabilitado se houver validação inicial).

3.  **Preenchimento**: Usuário preenche os campos obrigatórios.
    -   *Checklist*:
        -   Testar máscara de telefone `(99) 99999-9999`.
        -   Testar validação de e-mail em tempo real (se houver).
        -   Confirmar digitação de senha oculta (dots).

4.  **Submissão**: Clica em "Salvar".
    -   *Checklist*:
        -   Botão exibe estado de loading/spinner.
        -   Formulário bloqueia edição durante envio.

5.  **Conclusão**: O modal fecha, um Toast de sucesso aparece, e o novo usuário surge na lista.
    -   *Checklist*:
        -   Verificar Toast "Usuário criado com sucesso".
        -   Confirmar fechamento do modal.
        -   Validar presença do novo registro na lista sem recarregar a página.

**Campos e Validações (`validation.ts`)**:
-   `avatar_url`: Opcional. Upload de imagem.
-   `full_name`: Texto (Nome Completo).
-   `email`: Email válido (Obrigatório). **Unique** no sistema.
-   `phone`: Máscara `(99) 99999-9999`.
-   `cpf`: Validação de formato CPF.
-   `role`: Select (Admin, Operador, Recepção).
-   `password`: Mínimo 8 caracteres.
-   `password_confirmation`: Deve ser igual à senha.

**Cenários de Teste (Test Cases)**:

| ID | Cenário | Passos | Resultado Esperado | Status |
|:---|:---|:---|:---|:---|
| `CRT-01` | **Sucesso Simples** | Preencher campos obrigatórios e salvar. | Criar usuário, fechar modal, atualizar lista. | ✅ |
| `CRT-02` | **Erro de Validação** | Deixar email vazio e salvar. | Exibir mensagem de erro inline "Campo obrigatório". | ✅ |
| `CRT-03` | **Senhas Divergentes** | Digitar senhas diferentes. | Bloquear envio e alertar "As senhas não coincidem". | ✅ |
| `CRT-04` | **Email Duplicado** | Usar email já existente. | API retorna 422, exibir erro no topo do modal. | ✅ |
| `CRT-05` | **Multi-Tenant** | Criar usuário no Business A. | Usuário NÃO deve aparecer no Business B. | ✅ |

---

### 3. ✏️ Edição de Usuário

Atualização de dados cadastrais ou redefinição de senha.

**Fluxo do Usuário**:
1.  **Seleção**: Na lista, usuário clica no ícone de **Lápis (Edit)** no card do usuário alvo.
    -   *Checklist*:
        -   Verificar tooltip "Editar" no botão.
        -   Garantir que os dados carregados correspondem ao usuário clicado.

2.  **Carga de Dados**: O modal abre com os dados pré-carregados.
    -   *Checklist*:
        -   Título do modal "Editar Usuário".
        -   Inputs (Nome, Email, Telefone) preenchidos corretamente.
        -   **Campos de Senha** devem estar vazios.

3.  **Edição**: Usuário altera campos desejados.
    -   *Checklist*:
        -   Modificar um campo (ex: Telefone).
        -   Deixar senha vazia (para manter a atual).
        -   Preencher senha (para alterar).

4.  **Submissão**: Clica em "Salvar".
    -   *Checklist*:
        -   Toast de sucesso "Usuário atualizado".
        -   Verificar reflexo da alteração na lista imediatamente.
        -   Se alterou senha, tentar login com nova senha (teste E2E).

**Regras Específicas**:
-   **Senha Opcional**: Na edição, se os campos de senha ficarem vazios, a senha **não é alterada**.
-   **Bloqueio de Email**: Geralmente email é imutável ou requer re-verificação (nesta versão é editável).

**Cenários de Teste (Test Cases)**:

| ID | Cenário | Passos | Resultado Esperado | Status |
|:---|:---|:---|:---|:---|
| `EDT-01` | **Carga de Dados** | Abrir modal de edição. | Inputs devem vir preenchidos com dados atuais. | ✅ |
| `EDT-02` | **Troca de Senha** | Preencher campos de senha na edição. | Atualizar senha no backend. | ✅ |
| `EDT-03` | **Manter Senha** | Deixar senha vazia e salvar outros dados. | Senha antiga permanece válida. | ✅ |
| `EDT-04` | **Mudança de Status** | Alterar de Ativo para Inativo. | Usuário deve sumir da lista padrão (se filtro=ativos). | ✅ |

---

### 4. 🗑️ Exclusão (Soft Delete)

Remoção lógica de um usuário.

**Fluxo do Usuário**:
1.  **Solicitação**: Usuário clica no ícone **Lixeira (Trash)** na linha do usuário.
    -   *Checklist*:
        -   Verificar tooltip "Excluir".
        -   Garantir que não exclui direto (precisa de confirmação).

2.  **Confirmação**: Um alerta/modal de confirmação é exibido.
    -   *Checklist*:
        -   Mensagem clara: "Tem certeza que deseja excluir...?".
        -   Botão de confirmação deve ser perigoso (vermelho).
        -   Botão "Cancelar" deve fechar o modal sem ação.

3.  **Execução**: Usuário confirma a exclusão.
    -   *Checklist*:
        -   Item desaparece visualmente da lista (Optimistic Update).
        -   Toast de sucesso é exibido.

4.  **Validação**: Verificação pós-exclusão.
    -   *Checklist*:
        -   Recarregar a página para garantir que o item não volta.
        -   Verificar se o contador total de usuários decrementou.

**Cenários de Teste (Test Cases)**:

| ID | Cenário | Passos | Resultado Esperado | Status |
|:---|:---|:---|:---|:---|
| `DEL-01` | **Exclusão com Sucesso** | Confirmar exclusão. | Item some da lista, Toast de sucesso. | ✅ |
| `DEL-02` | **Cancelar Exclusão** | Clicar em Cancelar no alerta. | Nenhuma ação tomada, modal fecha. | ✅ |

---

### 5. 👁️ Detalhes do Usuário (Expansão de Linha)

Visualização rápida de informações extras sem abrir modal ou sair da tela.

**Fluxo do Usuário**:
1.  **Expansão**: Usuário clica na **linha da tabela** (área clicável) OU no ícone **Chevron**.
    -   *Checklist*:
        -   Cursor deve indicar interatividade (pointer).
        -   Ícone Chevron deve rotacionar (indicando estado aberto).
        -   Animação de slide-down suave.

2.  **Visualização**: A linha expande revelando o componente de detalhes.
    -   *Checklist*:
        -   Verificar se o componente `UserExpandedCard` (placeholder ou real) é renderizado.
        -   Garantir que não quebra o layout das outras linhas.
        -   Verificar se dados sensíveis não são expostos indevidamente.

3.  **Colapso**: Usuário clica novamente na linha ou no Chevron.
    -   *Checklist*:
        -   A linha deve voltar ao tamanho original.
        -   Estado visual (rotação do ícone) deve resetar.

**Estado Atual**:
-   O mecanismo de expansão (`ListCard` + `expandedMap`) já existe e funciona.
-   O conteúdo interno é renderizado por `UserExpandedCard.vue`.

**Cenários de Teste (Test Cases)**:

| ID | Cenário | Passos | Resultado Esperado | Status |
|:---|:---|:---|:---|:---|
| `EXP-01` | **Expandir Linha** | Clicar no corpo da linha. | Aumentar altura da linha e exibir área extra. | ✅ |
| `EXP-02` | **Conteúdo Detalhado** | Verificar dados exibidos. | Deve mostrar ID, Data de Criação, Perfil e Email. | ✅ |
| `EXP-03` | **Colapsar** | Clicar novamente na linha expandida. | Retornar ao tamanho original. | ✅ |

---

## 🛠️ Arquitetura Técnica

### Árvore de Componentes
```mermaid
graph TD
    Page[UsersPage.vue] --> Layout[EntityIndexPage]
    Page --> Metrics[StatCard Group]
    Page --> Filters[FiltersButton]
    Layout --> List[ListUsers]
    List --> Expanded[UserExpandedCard]
    Layout --> Form[UserForm]
    Form --> MainForm[UserMainForm]
    
    subgraph "Slots do EntityIndexPage"
        Metrics -->|#pre-body-content| Layout
        Filters -->|#header-actions| Layout
        List -->|#default| Layout
    end
```

### Detalhes de Implementação

1.  **Multi-tenancy**:
    - O frontend recebe `businessId` via Store de Autenticação.
    - O Backend filtra tudo via `GlobalScope` ou middleware de Tenant.
    - **Atenção**: O model `User` não tem `business_id`. A relação é via tabela pivô `memberships`. O frontend recebe um objeto normalizado onde `business_id` é injetado para facilitar a manipulação.

2.  **Offline-First**:
    - Ao carregar a página, o `UsersPage` chama `useUsersCatalog`.
    - O Store verifica se já tem dados. Se tiver, exibe **imediatamente**.
    - Em background, dispara `syncDelta` para buscar atualizações.
    - Se houver mudanças, a UI atualiza reativamente.

---

## 📜 Histórico de Decisões e Evolução

Esta seção documenta a linha do tempo das decisões arquiteturais tomadas para esta página, servindo como memória técnica do projeto.

### 1. Documentação SSOT (Dez/2025)
*   **Decisão**: Criar uma **Fonte Única de Verdade (SSOT)** para a página em `docs/.../pages/users-page.md`.
*   **Motivo**: A documentação estava fragmentada. Precisávamos de um ponto central que servisse tanto para Agentes de IA (com meta-instruções e checklists) quanto para humanos.
*   **Alternativa Rejeitada**: Criar pasta `page-components`. Optamos por `pages` para focar no conceito de "Tela/Funcionalidade" e não apenas na estrutura de código.

### 2. Estrutura de Testes
*   **Decisão**: Mapear cada funcionalidade (Fluxo) a um **ID de Teste** único (ex: `LST-01`, `CRT-04`).
*   **Motivo**: Facilitar a rastreabilidade entre o requisito de negócio e o código de teste automatizado. Isso permite que a IA verifique rapidamente se uma feature tem cobertura.
*   **Link**: Veja a estrutura em [Test Patterns](../../tests-patterns/tests/README.md).

### 3. Componentização de Listagem
*   **Decisão**: Extrair a lógica visual de listagem para `ListCard` e usar slots para conteúdo customizado.
*   **Motivo**: O layout de lista com avatar, texto principal, subtítulo e ações é repetido em todo o sistema (Pacientes, Produtos). Centralizar no `ListCard` reduz duplicação.

### 4. Expansão de Linha (Row Expansion)
*   **Decisão**: Usar um `Map<string, boolean>` (`expandedMap`) para controlar o estado de expansão localmente em vez de alterar o objeto de dados.
*   **Motivo**: Performance e imutabilidade. Não queríamos sujar o objeto `User` vindo da API com propriedades de UI (`isOpen`).

---

## 🧪 Cobertura de Testes e Bugs Prioritários

Esta página já possui um esquema sólido, mas o esforço atual de cobertura (`TASK-20251228-users-page-full-coverage`) indica brechas importantes. Use as linhas abaixo para relacionar pontos de teste com bugs ou gaps identificados pela auditoria:

| Área | Status atual | Lacunas críticas | Referência de teste |
| --- | --- | --- | --- |
| **UserRegistration flow** | Testes backend parciais | Bug no backend que tenta escrever `business_id` direto no `users` (veja análise detalhada em `AI-NARUTO--TASK-20251228-analise-cobertura-testes-usuarios.md`). | Criar spec de integração (`UsersRegistration.spec.ts`) cobrindo multi-tenancy e validação 422. |
| **CRUD (Create/Update/Delete/Show)** | Alguns casos | Falta testes de atualização parcial, exclusões e filtros com memberships. | `tests/playwright/users/users-crud.spec.ts` (em progresso) + novos vitest suits para `UserForm` e `ListUsers`. |
| **Filtros persistentes e paginadores** | Cobertura existente em UI | Ainda há edge cases com múltiplos filtros (Status+Role+Dates) e reset de filtros via URL. | Expandir `ListUsers.spec.ts` para cobrir badge numérico, filtros combinados e reset. |
| **Sincronização offline** | Monitores manuais | `syncDelta` não possui testes automatizados que validem conflito remoto vs dados locais. | Criar testes unitários para `users.store.ts` simulando delta conflitante/rollback. |
| **Expansão de linha + UserExpandedCard** | Conteúdo pronto | O card exibe dados básicos mas falta validação e testes de segurança de campos sensíveis (ex: email interno, memberships). | Adicionar `UserExpandedCard.spec.ts` garantindo campos permitidos e animação de colapso. |

## 🚧 Bugs e Implementações Pendentes

- **UserRegistrationController/IA**: Corrigir o bug identificado (tentativa de escrever `business_id` direto no model `User`) antes de qualquer nova cobertura; documente a solução e confirme com QA/Backend antes de avançar com testes de fluxo.  
- **Multi-tenancy com Memberships**: O frontend ainda assume que `business_id` vem atrelado ao user; precisamos documentar e reforçar na store (`users.store.ts`) o uso exclusivo de memberships, evitando uso fora do contexto.  
- **Exportação e relatórios**: A funcionalidade de exportação ainda não existe; além do botão, precisamos garantir que filtros (como o badge) sejam aplicados ao CSV/Excel exportado.  
- **Mobile view adaptativa**: UI quebra em <768px; considere criar layout de cards e reusar `ListCard` para manter consistência em dispositivos pequenos.

## 🔄 Próximos Passos Recomendados

1. **Hack de bugs críticos**: alinhe com backend o fix de `UserRegistrationController` e confirme se os testes backend que compõem `UserControllerCreateTest` e `AuthController` passaram.  
2. **Estruturar novos testes**: documentar quais specs Vitest/Playwright precisam ser criados e mapear dependências entre eles (p.ex. `UserForm.spec.ts` deve reutilizar mocks de validação).  
3. **Alinhar cobertura com tasks**: vincule cada novo teste listado acima (ex: `UsersListingFilters.spec.ts`) ao task `TASK-20251228-users-page-full-coverage` e atualize o template de QA.  
4. **Manter o backlog vivo**: alimentar este arquivo sempre que um novo bug ou hipótese surgir (ex: sincronização delta ou exportação), referenciando tickets ou tarefas novas.

---

> **Instrução para Agentes**: Ao trabalhar nesta página, sempre comece lendo o **Checklist de Qualidade**. Se encontrar um bug, crie um teste que reproduza o erro antes de corrigir. Se adicionar uma feature, adicione o teste correspondente e atualize este arquivo.
