# Segurança

## Comunicação de vulnerabilidades

Não publique credenciais, dados de pacientes ou detalhes exploráveis em issues públicas. Utilize o canal privado de segurança do repositório, quando habilitado, ou entre em contato com o mantenedor por um canal privado previamente confirmado.

## Credenciais e dados

- Use `.env.example` e `.env.testing.example` apenas como modelos; mantenha os valores reais em arquivos ignorados pelo Git.
- Use dados fictícios para testes e demonstrações.
- Não versione bancos, sessões, logs, uploads privados ou capturas de navegador.
- Uma exclusão no commit atual não remove o conteúdo do histórico Git.
- Revogue e substitua qualquer credencial que tenha sido versionada antes de tornar o repositório público; remova o conteúdo sensível do histórico que será publicado.

## Verificações antes de publicar

```bash
gitleaks dir --redact .
gitleaks git --redact --log-opts="--all" .
```

Examine os resultados: exemplos e fixtures podem gerar alertas, e a ausência de alertas não garante ausência de dados privados. Verifique também permissões de acesso entre clínicas e configurações de produção. Os recursos de secret scanning e push protection dependem da configuração da plataforma; sua ativação não é garantida por este arquivo.
