# Regra de Negócio: [Nome da Regra]

> **ID**: [RN-XXX]
> **Módulo**: [Ex: Agendamento, Faturamento]
> **Entidades Afetadas**: `[EntityA]`, `[EntityB]`
> **Status**: [Ativa | Deprecada | Proposta]

## 📜 Definição
[Descrição clara e concisa da regra de negócio em linguagem natural. Ex: "Um paciente não pode ter dois agendamentos no mesmo horário com o mesmo médico."]

## 🎯 Critérios de Aceitação
*   [ ] O sistema deve impedir X quando Y acontecer.
*   [ ] O usuário deve ser notificado se Z.
*   [ ] A operação deve ser registrada no log de auditoria.

## 🧪 Casos de Uso (Cenários)

### Cenário 1: [Caminho Feliz]
*   **Dado** que [condição inicial]
*   **Quando** [ação do usuário/sistema]
*   **Então** [resultado esperado]

### Cenário 2: [Exceção/Erro]
*   **Dado** que [condição inválida]
*   **Quando** [ação]
*   **Então** [deve retornar erro específico]

## 🚫 Exceções
*   [Caso onde a regra não se aplica. Ex: "Em casos de emergência médica, a regra de conflito de horário pode ser sobrescrita por um Administrador."]

## 💻 Implementação Técnica

### Onde a regra vive?
*   **Camada**: [Backend (Policy/Service) | Frontend (Validação) | Database (Constraint)]
*   **Classe/Arquivo**: `App\Services\AppointmentService.php`
*   **Método**: `checkAvailability()`

### Validação
```php
// Exemplo de lógica de validação
if ($this->hasConflict($appointment)) {
    throw new BusinessRuleException('Conflito de horário detectado.');
}
```

## 🔗 Dependências
*   [RN-001: Regra Relacionada]
*   [Entidade: Appointments]
