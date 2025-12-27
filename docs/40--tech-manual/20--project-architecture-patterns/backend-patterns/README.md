# Padrões de Backend

## 📂 Visão Geral
Diretrizes para escrita de código PHP no lado do servidor (Laravel).

## 🎮 Controllers
Os controllers devem ser "magros". Eles servem apenas para:
1.  Receber a requisição.
2.  Validar dados (via FormRequest).
3.  Chamar um Service ou Model.
4.  Retornar uma resposta padronizada (via Resource).

### Nomenclatura
*   `ModelNameController.php` para CRUD padrão.
*   `ModelNameSyncController.php` (ou métodos `sync` no controller principal) para sincronização.

## 🛡 Requests (Validação)
Toda entrada de dados deve ser validada por um `FormRequest`.
*   **Local**: `App\Http\Requests`.
*   **Regra**: Nunca use `$request->validate()` diretamente no controller.
*   **Autorização**: O método `authorize()` deve verificar permissões via Policy.

## 📦 Resources (API Response)
Usamos API Resources para transformar models em JSON.
*   **Local**: `App\Http\Resources`.
*   **Padrão**: Snake Case para chaves do JSON (`first_name`, não `firstName`).
*   **Datas**: Sempre retornar ISO-8601 (`Y-m-d H:i:s`).

## 👮 Policies (Autorização)
Toda ação deve ser autorizada.
*   **Local**: `App\Policies`.
*   **Uso**: `$this->authorize('view', $model)` no controller.

## 🧠 Services
Lógica de negócio complexa, integrações externas e operações que envolvem múltiplos models.
*   **Exemplo**: `EvolutionService` lida com a complexidade da API do WhatsApp, expondo métodos simples como `sendMessage()`.
