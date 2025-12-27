# Design Patterns

## 📂 Visão Geral
Padrões de design de software "GoF" ou arquiteturais aplicados especificamente neste projeto.

## 🏭 Factory Pattern
Usado extensivamente na integração de IA.
*   **Onde**: `App\Services\Ai\Factory\AiProviderFactory`.
*   **Por que**: Permite trocar o provedor de IA (OpenAI <-> Gemini) apenas mudando uma configuração no `.env`, sem alterar o código cliente.

## 🔌 Adapter Pattern
Usado para padronizar respostas de diferentes APIs externas.
*   **Exemplo**: Interfaces de Gateway de Pagamento ou Mensageria.

## 💉 Dependency Injection
O Laravel resolve dependências automaticamente nos construtores de Controllers e Jobs.
*   **Regra**: Sempre injete interfaces (`AiServiceInterface`), nunca implementações concretas (`GeminiService`), para facilitar testes (Mocking).

## 👁 Observer Pattern
Usado para disparar ações colaterais quando um Model é alterado.
*   **Onde**: `App\Observers`.
*   **Exemplo**: `UserObserver` pode criar logs ou enviar emails de boas-vindas após criação de usuário.
