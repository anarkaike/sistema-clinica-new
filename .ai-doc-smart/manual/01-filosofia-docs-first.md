# 📜 Filosofia Central: Docs First ("The Law")

> *"A documentação não é um artefato póstumo. Ela é o projeto arquitetônico vivo que precede e governa a construção."*

---

## 🎯 O Conceito Fundamental

Em um ecossistema de desenvolvimento assistido por Inteligência Artificial, a velocidade de produção de código é exponencial. Sem uma âncora de verdade estável, essa velocidade se transforma em caos. O código muda, refatora-se e expande-se em minutos. Se a documentação for apenas um "registro histórico", ela se torna obsoleta no instante em que é escrita.

Nossa filosofia **Docs First** inverte essa lógica:

1.  **A Documentação é a Verdade (Source of Truth - SSoT).**
2.  **O Código é apenas uma manifestação executável da documentação.**
3.  **Nada existe no código se não existir primeiro na documentação.**

## ⚖️ A Regra de Ouro da Consistência

Se, em qualquer momento, você (Humano ou IA) encontrar uma divergência entre o que o código faz e o que a documentação diz que ele deveria fazer:

### 🛑 PARE IMEDIATAMENTE.

Não tente "consertar o código para funcionar". Isso é o caminho para a dívida técnica e alucinação da IA. Siga este algoritmo de decisão:

```mermaid
graph TD
    A[Divergência Encontrada] --> B{A Doc está errada?}
    B -- Sim (Obsoleta) --> C[Atualize a Documentação]
    C --> D[Comite a Documentação]
    D --> E[Refatore o Código para bater com a nova Doc]
    B -- Não (Código Bugado) --> F[Corrija o Código]
    F --> G[Verifique conformidade com a Doc]
```

## 🧠 Benefícios Estratégicos

### 1. Imunidade à Alucinação
As LLMs (Large Language Models) tendem a inventar padrões quando não têm contexto claro. Ao forçar a leitura da documentação antes da codificação, garantimos que a IA "carregue o contexto" correto na memória de trabalho.

### 2. Onboarding Instantâneo
Qualquer novo agente de IA (ou desenvolvedor humano) que entrar no projeto pode ler a pasta `/docs` e entender instantaneamente a arquitetura, regras de negócio e estado atual, sem precisar ler milhares de linhas de código fonte.

### 3. Reversibilidade e Segurança
Se uma implementação de código falhar catastroficamente, a documentação serve como o "checkpoint" seguro. Podemos pedir para a IA: *"Apague esse código e implemente novamente seguindo estritamente a doc X"*.

## 🚀 Como Aplicar no Dia a Dia

| O que você quer fazer? | Ação Docs First |
| :--- | :--- |
| **Criar uma nova feature** | Escreva primeiro a *Task* ou *User Story* na documentação, definindo inputs, outputs e regras. |
| **Corrigir um bug** | Documente a análise do erro, a causa raiz e a solução proposta antes de escrever uma linha de fix. |
| **Refatorar código** | Atualize o diagrama de arquitetura ou o padrão técnico na doc para refletir o novo modelo desejado. |

---

> **Lembre-se:** Código sem documentação é apenas ruído digital esperando para quebrar. Documentação sem código é um sonho. **Documentação que guia o código é Engenharia de Software Moderna.**
