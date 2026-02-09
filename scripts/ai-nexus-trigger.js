#!/usr/bin/env node

/**
 * AI-NEXUS Gateway Trigger
 * 
 * Script para ativar automaticamente AI-NEXUS como gateway central
 * para qualquer demanda de gestão do projeto.
 * 
 * Uso:
 * node scripts/ai-nexus-trigger.js --action "prioridade"
 * node scripts/ai-nexus-trigger.js --action "roadmap"
 * node scripts/ai-nexus-trigger.js --action "status"
 */

const fs = require('fs');
const path = require('path');

const ACTIONS = {
  prioridade: "Analisar e definir prioridades atuais do backlog",
  roadmap: "Atualizar roadmap e próximos sprints",
  status: "Gerar status report do projeto",
  blocker: "Investigar blockers e riscos",
  handoff: "Coordenar handoff entre agentes",
  planning: "Iniciar sprint planning",
  retro: "Facilitar retrospective"
};

function showUsage() {
  console.log(`
🌐 AI-NEXUS Gateway Trigger

Uso:
  node scripts/ai-nexus-trigger.js --action <ação>

Ações disponíveis:
${Object.keys(ACTIONS).map(key => `  ${key.padEnd(10)} - ${ACTIONS[key]}`).join('\n')}

Exemplos:
  node scripts/ai-nexus-trigger.js --action prioridade
  node scripts/ai-nexus-trigger.js --action status
  node scripts/ai-nexus-trigger.js --action roadmap
  `);
}

function loadPersona() {
  const personaPath = path.join(__dirname, '../.ai-workspace/personas/AI-NEXUS.md');
  if (!fs.existsSync(personaPath)) {
    console.error('❌ Persona AI-NEXUS não encontrada!');
    process.exit(1);
  }
  return fs.readFileSync(personaPath, 'utf8');
}

function generatePrompt(action) {
  const actionDesc = ACTIONS[action] || action;
  const persona = loadPersona();
  
  return `
${persona}

## 🎯 Ação Solicitada: ${action.toUpperCase()}

**Descrição:** ${actionDesc}

## 📋 Contexto do Projeto
- Data/Hora: ${new Date().toISOString()}
- Diretório: ${process.cwd()}
- Quem solicitou: ${process.env.USER || 'Sistema'}

## 🚀 Instruções
1. Assumir a persona AI-NEXUS completamente
2. Analisar o estado atual do projeto
3. Executar a ação solicitada com base nas melhores práticas
4. Documentar resultados e próximos passos
5. Atualizar arquivos de gestão conforme necessário

## 🔗 Referências Úteis
- .ai-workspace/management/project-status.md
- .ai-doc/data/tasks/README.md
- .ai-workspace/management/orchestration.yaml

---
**AI-NEXUS Gateway ativado para:** ${actionDesc}
  `.trim();
}

function main() {
  const args = process.argv.slice(2);
  const actionIndex = args.indexOf('--action');
  
  if (actionIndex === -1 || !args[actionIndex + 1]) {
    showUsage();
    process.exit(1);
  }
  
  const action = args[actionIndex + 1].toLowerCase();
  
  if (!ACTIONS[action] && !action.startsWith('custom:')) {
    console.error(`❌ Ação desconhecida: ${action}`);
    showUsage();
    process.exit(1);
  }
  
  const prompt = generatePrompt(action);
  
  // Salvar prompt para uso do agente
  const outputPath = path.join(__dirname, '../.ai-workspace/active-prompts/nexus-gateway.md');
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, prompt);
  
  console.log(`✅ AI-NEXUS Gateway ativado para ação: ${action}`);
  console.log(`📝 Prompt salvo em: ${outputPath}`);
  console.log(`\n🌐 Comando para agente: "Assuma a identidade AI-NEXUS e execute a ação ${action}"`);
}

if (require.main === module) {
  main();
}

module.exports = { generatePrompt, ACTIONS };
