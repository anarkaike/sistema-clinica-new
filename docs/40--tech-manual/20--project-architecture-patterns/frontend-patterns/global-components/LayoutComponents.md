# 📐 Componentes de Layout

Estes componentes formam o esqueleto das páginas e da navegação do sistema.

---

## 1. 🏷️ PageHeader

O cabeçalho padrão de cada página interna (dentro do `AppShell`). Ele garante que todas as telas tenham título, subtítulo e botões de ação alinhados consistentemente.

### Recursos
*   📱 **Responsivo**: Em mobile, agrupa as ações em um menu dropdown "MoreHorizontal" automaticamente.
*   🍞 **Semântico**: Usa tag `h1` para acessibilidade e SEO interno.

### Exemplo
```vue
<PageHeader 
  title="Pacientes" 
  subtitle="Gerencie os cadastros da clínica"
>
  <template #actions>
    <GlobalButton label="Exportar" icon="Download" />
    <GlobalButton label="Novo Paciente" icon="Plus" type="primary" />
  </template>
</PageHeader>
```

---

## 2. 🧊 Sidebar & SidebarItem

A barra lateral de navegação.
*   **Sidebar**: Container colapsável. Gerencia o estado "expandido/recolhido" e renderiza o logo.
*   **SidebarItem**: Link individual. Gerencia o estado "ativo" (highlight) baseado na rota atual do Inertia/Vue Router. Suporta sub-menus.

> **Nota**: A estrutura do menu geralmente é definida em um arquivo de configuração ou vinda do backend, e iterada para gerar os `SidebarItem`s.

---

## 3. 🔝 HeaderBar

A barra superior fixa.
*   Contém o botão de **Toggle Sidebar** (hambúrguer).
*   Exibe o **SessionHeader** (avatar do usuário, dropdown de perfil, troca de tenant).
*   Pode conter breadcrumbs ou busca global.

---

## 4. 🦶 FooterBar

Rodapé da aplicação. Geralmente exibe copyright e versão do sistema. É simples e estático na maioria dos casos.
