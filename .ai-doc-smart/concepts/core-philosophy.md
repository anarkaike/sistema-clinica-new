# 📜 Filosofia Central: Docs First ("The Law")

> **Princípio**: A documentação é a Verdade. O código é apenas a manifestação executável da documentação.

## 1. Por que Docs First?

Em projetos acelerados com auxílio de IA, o código muda muito rápido. Sem uma âncora de verdade estável, o conhecimento se fragmenta e as IAs começam a "alucinar" padrões antigos.

A documentação serve como o **Genoma do Projeto**. Se o genoma estiver corrompido, o organismo (software) nascerá defeituoso.

## 2. A Regra de Ouro

**Se você encontrar uma discrepância entre o Código e a Documentação:**

1.  🛑 **PARE**. Não "conserte" o código para funcionar.
2.  🤔 **ANALISE**. A documentação está obsoleta ou o código foi implementado errado?
3.  📝 **AÇÃO**:
    *   **Caso 1 (Doc Obsoleta)**: Atualize a documentação PRIMEIRO. Comite a doc. Só depois ajuste o código.
    *   **Caso 2 (Código Errado)**: Ajuste o código para obedecer a documentação.

## 3. Single Source of Truth (SSoT)

O arquivo `docs/00--intro/ai-agents-strategy-and-rules.md` é a autoridade suprema para o comportamento dos Agentes.
*   Ele define quem você é (Persona).
*   Ele define como você trabalha (Protocolos).
*   Ele define onde você guarda suas memórias (Identidades).

Nenhuma instrução em um chat efêmero deve sobrepor as regras definidas na SSoT. Se uma regra nova for necessária, ela deve ser escrita na SSoT.
