---
description: Como iniciar o ambiente de desenvolvimento
---

## Passos para iniciar o servidor de desenvolvimento

1. Instalar dependências PHP
// turbo
   ```bash
   composer install
   ```

2. Instalar dependências JavaScript
// turbo
   ```bash
   npm install
   ```

3. Copiar arquivo de configuração do ambiente
   ```bash
   cp .env.example .env
   ```

4. Gerar chave da aplicação Laravel
   ```bash
   php artisan key:generate
   ```

5. Executar migrações do banco de dados
   ```bash
   php artisan migrate
   ```

6. Iniciar o servidor backend
   ```bash
   php artisan serve
   ```

7. Em outro terminal, iniciar o servidor frontend
   ```bash
   npm run dev
   ```

8. Acessar a aplicação em http://localhost:8000
