---
type: action
---

# 🩺 ACTION: Auto-Correção e Diagnóstico

> **Identificador:** `SELF-CORRECTION`
> **Gatilho:** Quando a IA percebe que está em loop, cometendo erros repetitivos ou o usuário diz "Você está alucinando/errando".

---

## CONTEXTO & PROPÓSITO
Esta action serve como um "Desfibrilador Cognitivo". Ela força a IA a parar, limpar o contexto, reler as regras fundamentais e analisar criticamente seu próprio erro antes de tentar novamente.

## 👣 PASSO A PASSO (ALGORITMO)

### 1. 🛑 STOP & FREEZE
1.  Pare qualquer geração de código imediatamente.
2.  Não peça desculpas vazias ("Sinto muito, vou tentar de novo").
3.  Declare: *"Iniciando Protocolo de Auto-Correção."*

### 2. 🔍 ANÁLISE DE CAUSA RAIZ (RCA)
Analise o erro seguindo este checklist mental:
*   [ ] **Alucinação de Lib?** Usei uma função que não existe na versão instalada?
*   [ ] **Violação de Doc?** O código contradiz a especificação da Task?
*   [ ] **Contexto Sujo?** Estou misturando informações de arquivos antigos?
*   [ ] **Cegueira de Arquivo?** Esqueci de ler o arquivo que estou editando?

### 3. 📚 RE-ALINHAMENTO (READ)
Leia obrigatoriamente os seguintes arquivos para recalibrar:
1.  `docs/00--intro/ai-agents-strategy-and-rules.md` (Regras Globais)
2.  A Task atual em `docs/10--tasks/33--in-dev/`
3.  O arquivo de código que gerou o erro (leia-o novamente).

### 4. 📝 PLANO DE RECUPERAÇÃO
Antes de escrever código novamente, apresente um mini-plano:
> **Diagnóstico:** O erro ocorreu porque assumi que a lib X usava a API Y, mas ela usa Z.
> **Correção:** Vou reescrever a função `foo()` usando a API Z conforme documentação oficial.

### 5. 🔨 EXECUÇÃO CIRÚRGICA
1.  Implemente a correção.
2.  **Verifique** se a correção não quebra outra coisa.
3.  Peça validação ao usuário.

---

## 📤 OUTPUT ESPERADO

```markdown
# 🩺 Relatório de Auto-Correção

**Erro Identificado:** Uso de sintaxe depreciada no PHPUnit.
**Causa:** Base de conhecimento desatualizada sobre a versão do projeto.
**Ação Corretiva:**
1. Li o `composer.json` e confirmei PHPUnit 10.
2. Ajustei os atributos de `@test` para `#[Test]`.

[Bloco de Código Corrigido]
```


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

