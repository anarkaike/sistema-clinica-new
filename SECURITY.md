# 🔒 Security Policy

## Reporting Security Issues

If you discover a security vulnerability, please email: **[seu-email@exemplo.com]**

**DO NOT** create a public GitHub issue for security vulnerabilities.

---

## Environment Variables

This project requires several environment variables to run. **NEVER commit `.env` files** to the repository.

### Setup

1. Copy the example file:
   ```bash
   cp .env.example .env
   ```

2. Fill in your credentials:
   ```bash
   # Edit .env with your actual values
   nano .env
   ```

3. Generate application key:
   ```bash
   php artisan key:generate
   ```

### Required Variables

See `.env.example` for a complete list of required environment variables.

**Critical variables:**
- `APP_KEY` - Laravel encryption key
- `DB_PASSWORD` - Database password
- `AI_GEMINI_API_KEY` - Google Gemini API key
- `AI_OPENAI_API_KEY` - OpenAI API key
- `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` - S3 storage credentials
- `MAILERSEND_API_KEY` - Email service API key

---

## MCP Configuration

The `.mcp.json` file contains Model Context Protocol server configurations.

### Setup

1. Copy the example file:
   ```bash
   cp .mcp.json.example .mcp.json
   ```

2. Update with your actual credentials and paths

**NEVER commit `.mcp.json`** - it's already in `.gitignore`

---

## Pre-commit Hooks

We use `git-secrets` to prevent accidental commits of sensitive data.

### Installation

```bash
# Install git-secrets
brew install git-secrets

# Configure in repository
git secrets --install
git secrets --register-aws

# Add custom patterns
git secrets --add 'AIzaSy[A-Za-z0-9_-]{33}'
git secrets --add 'sk-proj-[A-Za-z0-9_-]+'
```

---

## Security Best Practices

1. **Never commit credentials**
   - Use `.env` files (already in `.gitignore`)
   - Use environment variables
   - Use secrets managers in production

2. **Rotate credentials regularly**
   - API keys every 90 days
   - Database passwords every 6 months
   - Application keys after security incidents

3. **Use strong passwords**
   - Minimum 16 characters
   - Mix of letters, numbers, symbols
   - Use password managers

4. **Keep dependencies updated**
   ```bash
   composer update
   npm update
   ```

5. **Review code before committing**
   ```bash
   git diff --cached
   ```

---

## GitHub Security Features

This repository uses:
- ✅ Secret scanning
- ✅ Push protection
- ✅ Dependabot alerts

---

## Incident Response

If credentials are exposed:

1. **Immediately revoke** the exposed credentials
2. **Generate new** credentials
3. **Update** all environments
4. **Review** access logs for unauthorized usage
5. **Report** to security team

---

## Contact

Security Team: **[seu-email@exemplo.com]**

---

Last updated: 2026-01-15
