# UserControllerDeleteTest

**Arquivo Fonte:** `tests/Feature/Api/UserControllerDeleteTest.php`  
**Tipo:** PHPUnit  
**Status:** Estável  
**Última Atualização:** 27/12/2025  

## Objetivo
Valida o comportamento do endpoint de exclusão de usuário (`DELETE /api/v1/users/{user}`), garantindo a correta implementação do soft delete, validações de segurança e integridade dos dados relacionados.

## Cenários Cobertos (Test Cases)

| ID | Cenário | Descrição | Status |
|:---|:---|:---|:---|
| `TC-USER-DELETE-001` | Exclusão lógica (soft delete) | Verifica se o usuário é marcado como excluído, mas não removido do banco | ✅ |
| `TC-USER-DELETE-002` | Autenticação obrigatória | Garante que apenas usuários autenticados podem excluir | ✅ |
| `TC-USER-DELETE-003` | Usuário não encontrado | Retorna 404 ao tentar excluir usuário inexistente | ✅ |
| `TC-USER-DELETE-004` | Isolamento entre tenants | Impede a exclusão de usuários de outros businesses | ✅ |
| `TC-USER-DELETE-005` | Preservação de relacionamentos | Verifica se as memberships não são excluídas | ✅ |
| `TC-USER-DELETE-006` | Restauração de usuário | Valida a possibilidade de restaurar um usuário excluído | ✅ |

## Detalhes Técnicos

### Comportamento de Exclusão
- Implementa **soft delete** (exclusão lógica)
- Adiciona timestamp em `deleted_at`
- Remove o usuário das consultas padrão do Eloquent
- Mantém os dados no banco para auditoria e recuperação

### Segurança
- Requer autenticação via token Bearer
- Verifica permissão no contexto do business atual
- Retorna 404 para usuários de outros businesses (security through obscurity)
- Não permite exclusão de usuários não encontrados

### Impacto nos Relacionamentos
- **Memberships**: São preservadas após a exclusão do usuário
- **Dados do usuário**: Permanecem no banco com `deleted_at` preenchido
- **Restauração**: O usuário pode ser restaurado mantendo seus relacionamentos

## Rota Testada
- `DELETE /api/v1/users/{user}`
  - Headers obrigatórios:
    - `Authorization: Bearer {token}`
    - `X-Business-Id: {business_id}`
  - Parâmetros de URL:
    - `user`: ID do usuário a ser excluído

## Dependências
- `App\Models\Business`
- `App\Models\User`
- `App\Models\Membership`
- `App\Models\Role`
- `App\Models\MarketVertical`
- `App\Models\Plan`

## Fluxo de Exclusão
1. Verifica autenticação e permissões
2. Marca o usuário como excluído (soft delete)
3. Mantém os relacionamentos (ex: memberships)
4. Remove o usuário das consultas padrão
5. Retorna status 200 em caso de sucesso

## Observações
- A exclusão é lógica (soft delete) por padrão
- O usuário não é exibido nas listagens após a exclusão
- Os dados podem ser recuperados diretamente no banco se necessário
- A restauração deve ser feita manualmente (não há endpoint específico na API)
- As memberships não são afetadas pela exclusão do usuário

## Melhorias Futuras
1. Implementar endpoint de restauração de usuário
2. Adicionar registro de auditoria para exclusões
3. Implementar confirmação por e-mail antes da exclusão
4. Adicionar motivo da exclusão
5. Implementar exclusão em lote
6. Adicionar período de retenção antes da exclusão definitiva
7. Implementar notificação para administradores sobre exclusões

## Exemplo de Uso
```php
// Excluir usuário
$response = $this->withHeaders([
    'Authorization' => 'Bearer '.$token,
    'X-Business-Id' => $businessId
])->deleteJson("/api/v1/users/{$userId}");

// Verificar exclusão lógica
$this->assertSoftDeleted('users', ['id' => $userId]);

// Verificar se as memberships foram mantidas
$this->assertDatabaseHas('memberships', ['user_id' => $userId]);
```
