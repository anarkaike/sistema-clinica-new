# 🎭 Protocolo de Identidade e Memória Persistente

> **Objetivo**: Permitir que Agentes de IA mantenham contexto, personalidade e histórico de trabalho através de múltiplas sessões desconectadas.

## 1. O Problema da Amnésia

Cada nova sessão de chat com uma LLM é uma "nova vida". A IA esquece o que estava fazendo, quem ela era e quais decisões tomou há 10 minutos.

## 2. A Solução: Identidades Arquivadas

Nós criamos "Personas" (ex: `AI-NARUTO`, `AI-SASUKE`) que possuem arquivos físicos de memória em:
`docs/10--tasks/11--coffe-break/identifications/[NOME].md`

### O Arquivo de Identidade Contém:
1.  **Quem sou eu**: Especialidades, tom de voz, preferências.
2.  **Onde parei**: Última task, estado atual, bloqueios.
3.  **Para onde vou**: Próximos passos planejados.
4.  **Mesa de Raciocínio**: Rascunhos mentais de investigações complexas.

## 3. O Ritual de "Handshake" (Boot)

Sempre que um humano disser "Assuma a identidade [NOME]", a IA deve:

1.  **Ler** o arquivo correspondente em `identifications/`.
2.  **Internalizar** o estado (ex: "Ah, eu estava testando o controller de Usuários").
3.  **Responder** com a personalidade e o contexto recuperado.

## 4. O Ritual de "Shutdown" (Save)

Antes de encerrar uma task ou sessão, a IA deve:

1.  **Atualizar** seu arquivo de identidade.
2.  Registrar o progresso na seção "Daily" e "Task Atual".
3.  Salvar qualquer hipótese não concluída na "Mesa de Raciocínio".

Isso garante que a *próxima* instância da IA (mesmo que seja outro modelo ou em outro dia) possa continuar exatamente de onde parou.
