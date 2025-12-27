# 🧩 Componentes Globais

> **Caminho**: [Home](../../../../README.md) > [Docs](../../../README.md) > [Arquitetura](../../README.md) > [Frontend](../README.md) > Componentes Globais

Este diretório documenta a biblioteca de componentes reutilizáveis do Sistema Clínica. Estes componentes são os blocos de construção fundamentais da nossa interface, projetados para garantir consistência visual, usabilidade e manutenibilidade em todo o projeto.

---

## 1. 🏗️ Filosofia e Arquitetura

Nossa arquitetura de frontend baseia-se no princípio de **Wrapper Pattern** (Padrão de Envelope). Nós não usamos componentes de bibliotecas de terceiros (como Ant Design) diretamente nas páginas de negócio. Em vez disso, criamos nossos próprios componentes "globais" que encapsulam essas bibliotecas.

### Por que fazemos isso?
1.  **Desacoplamento**: Se decidirmos trocar o Ant Design por outra biblioteca no futuro, alteramos apenas o componente global, não as 500 telas do sistema.
2.  **Padronização**: Garantimos que todos os modais tenham a mesma animação, todos os inputs tenham o mesmo tratamento de erro e todos os botões sigam o design system.
3.  **Produtividade**: Nossos componentes já vêm com configurações padrão otimizadas para o nosso negócio (ex: máscaras de CPF/CNPJ, formatação de moeda).

---

## 2. 🧠 Decisões Técnicas

*   **Framework**: Vue 3 (Composition API) + TypeScript.
*   **Base UI**: Ant Design Vue (encapsulado).
*   **Estilização**: Tailwind CSS v4. Usamos classes utilitárias para layout e espaçamento, mantendo o CSS "puro" mínimo.
*   **Ícones**: Lucide Icons (via componente `Icon.vue`).
*   **Gerenciamento de Estado Local**: `v-model` é usado extensivamente para two-way data binding.

---

## 3. 📂 Categorias de Componentes

Organizamos nossos componentes globais em quatro categorias principais dentro de `resources/js/components/`:

### 🎨 UI (`/ui`)
Componentes visuais de propósito geral.
*   **Exemplos**: `AppModal`, `GlobalButton`, `Badge`, `Alert`.
*   **Responsabilidade**: Exibir dados e capturar interações simples. Não devem conter lógica de negócio complexa.

### 📝 Forms (`/forms`)
Componentes de entrada de dados.
*   **Exemplos**: `FieldInput`, `FieldSelect`, `FieldDate`.
*   **Responsabilidade**: Gerenciar inputs, validações visuais, máscaras e emite eventos de mudança de valor.

### 📋 Lists (`/lists`)
Componentes para exibição de coleções de dados.
*   **Exemplos**: `ListCard`, `ExpandableList`.
*   **Responsabilidade**: Renderizar listas, tabelas ou grids de forma padronizada, com suporte a paginação e filtros.

### 📐 Layout (`/layout`)
Componentes estruturais da aplicação.
*   **Exemplos**: `AppShell`, `Sidebar`, `HeaderBar`.
*   **Responsabilidade**: Definir a estrutura macro da página e navegação.

---

## 4. 🚫 O que NÃO Fazer (Anti-patterns)

1.  **Nunca importe Ant Design diretamente**:
    *   ❌ `<a-input v-model:value="name" />`
    *   ✅ `<FieldInput v-model:value="name" />`
2.  **Não misture lógica de negócio**:
    *   Um `GlobalButton` não deve saber o que é "Salvar Paciente". Ele apenas emite um evento `@click`.
3.  **Não estilize margens externas no componente**:
    *   Componentes não devem ter `margin` externa padrão. Quem define o espaçamento é o componente pai (container).

---

## 5. 📏 Padrões de Implementação

Todos os componentes globais devem seguir estas convenções:

*   **Props**:
    *   Use `camelCase`.
    *   Sempre defina tipos e valores padrão.
    *   Props booleanas devem ter prefixo `is`, `has` ou `show` quando possível (ex: `isLoading`, `hasIcon`).
*   **Eventos**:
    *   Use `update:modelValue` (ou `update:value` para compatibilidade AntD) para binding principal.
    *   Nomes de eventos devem ser verbos no passado para ações concluídas (`saved`, `deleted`) ou infinitivo para solicitações (`save`, `delete`).
*   **Slots**:
    *   Use slots nomeados para flexibilidade (ex: `#header`, `#footer`, `#actions`).

---

## 6. 🗺️ Mapa de Componentes Globais

Abaixo, a documentação detalhada dos principais componentes:

### Componentes de Formulário & Input
- [**FieldInput**](./FieldInput.md): Inputs de texto, senha, máscaras e numéricos.
- [**FieldSelect**](./FieldSelect.md): Selects simples, múltiplos e remotos (AJAX).
- [**SpecializedSelects**](./SpecializedSelects.md): UserSelect, ServiceSelect e BusinessUnitSelect.
- [**ComplexFields**](./ComplexFields.md): RichText, Transfer, Scale, Choice, Pickers.
- [**FieldUpload**](./FieldUpload.md): Upload de arquivos com drag-and-drop e preview.
- [**SpecializedButtons**](./SpecializedButtons.md): Botões de filtro, data, confirmação e ações CRUD.

### Componentes de Estrutura & Layout
- [**AppModal**](./AppModal.md): Modais gerenciados globalmente ou localmente.
- [**AppShell**](./AppShell.md): Layout principal da aplicação (Sidebar, Header).
- [**PageTemplates**](./PageTemplates.md): EntityIndexPage e EntityFormPage.
- [**Card**](./Card.md): Container padrão para conteúdo.
- [**LayoutComponents**](./LayoutComponents.md): PageHeader, SectionTitle, AppContainer.
- [**AdvancedUI**](./AdvancedUI.md): AvatarMenu, NotificationBell, SearchBar, CountryFlag, LocaleSwitcher.
- [**FeedbackComponents**](./FeedbackComponents.md): Alert, Badge, EmptyState.
- [**UtilityComponents**](./UtilityComponents.md): Collapse, Tabs, Wrappers (Avatar, Tag).

### Componentes de Visualização de Dados
- [**ListComponents**](./ListComponents.md): ListCard, ExpandableList, Pagination e Tabelas.
- [**ChartComponents**](./ChartComponents.md): Gráficos de linha, barra, donut e área (ApexCharts).
- [**CalendarComponents**](./CalendarComponents.md): Calendários completos, mini-calendários e lista de ocupação (FullCalendar).

### Componentes de UI Avançada & Feedback
- [**GlobalButton**](./GlobalButton.md): Botão padrão com estados de loading e variantes.
- [**AdvancedUI**](./AdvancedUI.md): Avatar, Notificações, Busca Global, Switch de Idioma.
- [**FeedbackComponents**](./FeedbackComponents.md): Alert, Badge, EmptyState, Skeleton, Spinner.
- [**UtilityComponents**](./UtilityComponents.md): Collapse, Tabs, Wrappers (Avatar, Tag), ToggleSwitch.

### Componentes de Domínio e Ferramentas
- [**DomainComponents**](./DomainComponents.md): Docs, Patients, ThemeBuilder, Changelog.

---

## 7. 🎨 Temas e Customização

Nossos componentes são projetados para suportar temas (Dark/Light mode) nativamente via Tailwind v4.
*   Cores são definidas via variáveis CSS (`--primary`, `--bg-base`).
*   Use classes `dark:` do Tailwind para ajustes específicos de modo escuro.

---

## 8. ♿ Acessibilidade (a11y)

Esforçamo-nos para manter a acessibilidade:
*   Inputs sempre têm `label` associado.
*   Elementos interativos têm estados `focus` e `active` visíveis.
*   Cores seguem padrões de contraste mínimos.

---

## 9. 🧪 Testes

Todo componente global **DEVE** ter testes unitários em sua pasta `__tests__` correspondente.
*   Testamos renderização inicial.
*   Testamos emissão de eventos.
*   Testamos comportamentos condicionais (ex: loading state).

---

## 10. 🤝 Como Contribuir

Para criar um novo componente global:
1.  Identifique se é um padrão recorrente (usado em >3 lugares).
2.  Crie o arquivo em `resources/js/components/{categoria}/`.
3.  Adicione o teste em `__tests__`.
4.  Documente-o aqui nesta pasta.
