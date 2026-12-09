# Interface

A interface usa Vue 3, Inertia 2, Tailwind CSS 4 e Ant Design Vue. Os componentes do produto ficam em `resources/js/components` e os módulos de domínio em `resources/js/modules`.

Reutilize os wrappers de formulários, botões e modais existentes. Regras de domínio ficam no módulo consumidor; comportamento e apresentação compartilhados pertencem aos componentes comuns.

- Estados assíncronos precisam indicar carregamento e impedir submissões duplicadas.
- Mensagens de interface devem usar as traduções do projeto.
- Modais devem preservar estabilidade visual durante o carregamento.
- Testes de componentes não substituem inspeção visual e testes de navegador.

Consulte os [padrões de componentes](../40--tech-manual/20--project-architecture-patterns/frontend-patterns/componentes-reutilizaveis.md) e os [testes](../../tests/README.md).
