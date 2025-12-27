# 🐚 AppShell

O `AppShell` é o componente raiz que define o layout mestre da aplicação autenticada. Ele orquestra a Sidebar, o HeaderBar e a área de conteúdo principal.

---

## 📝 Visão Geral

O `AppShell` é responsável por:
1.  **Layout Responsivo**: Gerencia o colapso da Sidebar em mobile/desktop.
2.  **Scroll**: Define onde a página rola (no `body` ou num container interno).
3.  **Slots Globais**: Fornece locais para Modais globais, Toasts e overlays.

Geralmente, você não usa este componente diretamente nas páginas, pois ele já está configurado no `Layout.vue` padrão do Inertia.

---

## 💻 Estrutura

```html
<div class="app-shell">
  <Sidebar :collapsed="isCollapsed" />
  
  <div class="main-content">
    <HeaderBar @toggle-sidebar="toggle" />
    
    <main class="page-container">
      <slot /> <!-- Onde a página entra -->
    </main>
    
    <FooterBar />
  </div>
</div>
```

---

## 🧩 Integração com Inertia

No nosso projeto, o `AppShell` é usado como **Persistent Layout** no Vue/Inertia. Isso significa que quando você navega de `/pacientes` para `/agendamentos`, o `AppShell` (Sidebar e Header) **não** é destruído e recriado. Apenas o conteúdo do slot muda.

Isso mantém o estado da Sidebar (aberta/fechada) e evita "piscar" a tela.

---

## ⚙️ Props e Estado

O `AppShell` gerencia o estado `sidebarCollapsed` que muitas vezes é persistido no `localStorage` para lembrar a preferência do usuário.

---

## ⚠️ Customização

Se precisar criar uma página "sem chrome" (sem sidebar/header), como uma tela de Login ou Impressão, você deve usar um layout diferente (ex: `GuestLayout` ou `BlankLayout`), não o `AppShell`.
