# 📜 Filosofia Central: Docs First ("The Law")

> "A documentação não é um artefato morto. É o **código-fonte do conhecimento**."

---

## 1. O Princípio Fundamental

Em projetos modernos acelerados por IA, a velocidade de geração de código é insana. 
Isso cria um risco crítico: **A Amnésia Estrutural**.  
  
Se o conhecimento do sistema viver apenas na cabeça dos desenvolvedores ou em chats efêmeros, 
o projeto se tornará ingovernável em semanas.

**Nossa Lei:**
> **A Documentação é a Verdade (Single Source of Truth).**
> O código é apenas a manifestação executável da documentação.

## 2. Por que isso é vital para IAs?

Uma IA (LLM) não tem memória de longo prazo nativa integrada ao código. Ela "alucina" quando falta contexto.
A documentação serve como o **Contexto Evolutivo Incremental** que ancora a IA na realidade do projeto naquela versão ou branch.

*   Sem Docs: A IA chuta, inventa padrões e quebra convenções e depende de instruções verbosas e repetitivas no chat.
*   Com Docs First: A IA lê a regra, entende o padrão e gera código perfeito. 

## 3. A Regra de Ouro da Discrepância

**Se você (Humano ou IA) encontrar uma diferença entre o Código e a Documentação:**

1.  🛑 **PARE**. Não "conserte" o código para funcionar "na gambiarra".
2.  🤔 **ANALISE**. Quem está certo?
    *   *A Doc está velha?* (Cenário comum: o código evoluiu e a doc não).
    *   *O Código está errado?* (Cenário comum: implementação apressada).
3.  📝 **AÇÃO OBRIGATÓRIA**:
    *   **Se a Doc estiver velha**: Atualize a documentação **PRIMEIRO**. Comite a doc. Só depois toque no código.
    *   **Se o Código estiver errado**: Ajuste o código para obedecer a documentação.

**Nunca, jamais, altere o código sem antes garantir que a documentação reflete a nova realidade.**

## 4. O Ciclo de Vida "Docs First"

1.  **Pensar (Ideação)**: "Precisamos de uma feature de login."
2.  **Escrever (Documentação)**: Crie uma Task ou RFC descrevendo o login. Defina inputs, outputs e regras.
3.  **Codar (Implementação)**: Escreva o código seguindo estritamente o que foi documentado.
4.  **Validar (Teste)**: Verifique se o código atende a doc.

Se durante o passo 3 você perceber que a doc do passo 2 era ruim: **Volte para o passo 2**. Não pule para o passo 4.
