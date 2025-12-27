# Padrões de Testes

## 📂 Visão Geral
Estratégia de qualidade e testes automatizados.

## 🧪 PHPUnit (Backend)
Usamos PHPUnit para testes de Feature e Unitários.

### Estrutura
*   `tests/Feature`: Testes de endpoints API (Integration Tests). Simulam requisições HTTP reais.
*   `tests/Unit`: Testes isolados de classes/métodos (Services, Helpers).

### Convenções
*   **Banco de Dados**: Usamos `RefreshDatabase` trait para limpar o banco a cada teste.
*   **Factories**: Use Factories para criar massa de dados. `User::factory()->create()`.
*   **Nomenclatura**: `FeatureNameTest.php`. Métodos devem ser descritivos: `test_user_cannot_view_others_data()`.

## 🧪 Testes de Frontend
(Adicionar detalhes se houver Vitest/Cypress configurado, caso contrário marcar como TODO).

## ✅ O que testar?
1.  **Caminho Feliz**: O fluxo principal funciona?
2.  **Autorização**: Usuário A pode ver dados do Usuário B? (Critico em multitenant).
3.  **Validação**: O sistema rejeita dados inválidos?
4.  **Edge Cases**: Valores nulos, vazios ou extremos.
