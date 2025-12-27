# Guia de Estilização e Componentização para Agentes de IA

> 📚 **Índice da Documentação**: Veja [Índice da Documentação](../README.md) para navegar por toda a documentação do sistema.

> 🔗 **Documentação Relacionada**: 
> - [Guia de Adição de Entidades](../40--tech-manual/40--entities/00--getting-started.md) - Para criar componentes de UI para novas entidades

## Princípios
- Use `Tailwind` para layout e espaçamentos (flex, grid, gap, m/p, w/h, responsivo).
- Use uma única biblioteca de componentes por tela/fluxo. Evite misturar “motores”.
- Sempre crie wrappers para componentes das bibliotecas, evitando usar diretamente os componentes da biblioteca exceto para primitivos acessíveis.
- Sempre encapsule o uso de multiplos componentes ou configurações em wrappers para nossa biblioteca local de componentes
- Para componentes prontos, use `Ant Design Vue`. Para primitivos acessíveis, use `@headlessui/vue` com Tailwind.
- Não estilize o interior dos componentes da biblioteca com utilitários Tailwind; personalize via tokens/tema da própria biblioteca, sempre dark e light.
- Mantenha acessibilidade (foco, ARIA, estados) intrínseca da biblioteca escolhida.
- Use o MCP `vue-mcp` para interações com o vue.

## Stack Atual
- Vue 3 + Inertia.
- Tailwind v4 (`@import 'tailwindcss'` em `resources/css/app.css`).
- Ant Design Vue registrado: `resources/js/app.js:3-4` e `resources/js/app.js:17`.
- Headless UI em primitivos: `resources/js/components/ui/FilterDropdown.vue:58`.
- Flowbite plugin presente para utilitários Tailwind; não utilizar atributos `data-*` (não há uso em telas).

## Bibliotecas e Uso
- Ant Design Vue
  - Registro do plugin: `resources/js/app.js:17`.
  - Tema e variantes via `ConfigProvider`/tokens (cores, radius, tipografia, tamanhos).
  - Tabs verticais: `a-tabs` com `tabPosition="left" | "right"`.
  - Encapsule em wrappers do Design System (ex.: `Button`, `Card`, `Table`) e evite usar `a-*` diretamente nas páginas.
- Headless UI
  - Use para `Menu`, `Dialog`, `Tabs`, `Combobox`; estilize com Tailwind.
  - Exemplo de import: `resources/js/components/ui/FilterDropdown.vue:58`.
- Flowbite
  - Não usar atributos `data-*` nem JS de interações. Somente classes/utilitários Tailwind quando necessário.

## Cores e Tema
- Governança via tokens da biblioteca em uso (AntD `ConfigProvider`).
- Defina paleta base: `primary`, `success`, `warning`, `error`, `info` e estados de foco.
- Tailwind pode aplicar cores no layout externo (backgrounds de seção, separadores), não dentro do componente AntD.
- Temas claro/escuro: prefira variáveis CSS/tokens globais para alternância consistente.

## Espaçamentos e Layout
- Utilize a escala padrão do Tailwind para `m-*`, `p-*`, `gap-*`, `space-*`, `rounded-*`, `shadow-*`.
- Aplique Tailwind no wrapper do componente (`class` do container). Evite alterar espaçamentos internos do componente da biblioteca salvo via tokens.
- Padronize grids responsivos com `grid-cols-*` e breakpoints (`sm`, `md`, `lg`, `xl`).

## Boas Práticas
- Um motor por tela: escolha AntD ou Headless UI para uma página; não mescle ambos no mesmo bloco interativo.
- Centralize tema: configure tokens globais e evite cores ad-hoc no interior de componentes.
- Evite overrides profundos (`:deep(.ant-*)`); se necessário, aplique no wrapper do Design System e documente.
- Crie testes (Vitest) mínimos ao introduzir novos componentes ou plugins.

## Proibições
- Não misturar bibliotecas no mesmo componente (ex.: `a-dropdown` + `Menu` Headless UI juntos).
- Não aplicar utilitários de cor Tailwind dentro de componentes AntD para substituir variantes (`type="primary"`).
- Não usar `data-*` do Flowbite para JS de interações.

## Exemplos
- Botão AntD com Tailwind no wrapper:
  - `<a-button class="ml-2" type="primary" size="small">Ação</a-button>`
- Menu com Headless UI + Tailwind:
  - Ver `resources/js/components/ui/FilterDropdown.vue:2-8,58`.

## Referências de Código
- Registro AntD: `resources/js/app.js:3-4` (imports) e `resources/js/app.js:17` (`app.use(Antd)`).
- Headless UI: `resources/js/components/ui/FilterDropdown.vue:58` (imports). 

## Direcionalidade
- “Na frente” refere-se ao lado direito do elemento. Posicione ações secundárias à esquerda e primárias “na frente” à direita quando aplicável.

## Procedimento para Agentes
- Ao criar/alterar telas:
  - Selecionar a biblioteca de componentes para o fluxo.
  - Usar Tailwind para layout; tokens da biblioteca para tema.
  - Encapsular componentes em wrappers de Design System.
  - Adicionar teste Vitest básico (instalação/uso) e validar build.
