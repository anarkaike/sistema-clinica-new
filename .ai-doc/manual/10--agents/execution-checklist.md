# Checklist de Execução Completa

1. Identidade & Handshake
2. Plano de ação registrado (.ai-doc/analysis)
3. Task ativa documentada
4. Log/plan de execução atualizado
5. Resultados/testes verificados
6. Comunicação final com resumo e próximos passos

---

## 🌐 Conexão com Rede Neural Mothership

### Checklist de Conexão
- [ ] Mothership iniciado: `npm run mothership:start`
- [ ] Rede configurada: `npm run ops -- network config <url>`
- [ ] Handshake realizado: `npm run ops -- network connect`
- [ ] Status verificado: `npm run ops -- network status`
- [ ] Trust level definido: `npm run ops -- network trust <level>`

### Comandos Essenciais
```bash
# Iniciar servidor Mothership
npm run mothership:start

# Configurar URL da rede
npm run ops -- network config http://localhost:3456

# Conectar à rede
npm run ops -- network connect

# Verificar status
npm run ops -- network status

# Enviar mensagem para rede
npm run ops -- communication say "mensagem"

# Verificar agentes conectados
npm run ops -- registry scan
```

### Troubleshooting
- **Porta em uso**: `npm run mothership:start` mostrará se já está rodando
- **Falha de conexão**: Use SSH tunnel `ssh -L 3456:localhost:3456 user@vps`
- **Firewall**: Liberar porta 3456 com `sudo ufw allow 3456`

> **Documentação completa**: [Mothership Network Setup](../../docs/40--tech-manual/50--ai-agents/02--mothership-network-setup.md)
