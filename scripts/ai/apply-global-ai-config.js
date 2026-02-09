#!/usr/bin/env node

/**
 * Aplica configuração global gpt-4o-mini para todos os agentes
 */

const fs = require('fs');
const path = require('path');

const configPath = path.join(__dirname, '../../.ai-doc/config/global-ai-config.json');
const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));

console.log('🤖 Aplicando configuração global gpt-4o-mini...');
console.log(`📊 Modelo: ${config.default_model.model} ($${config.default_model.cost_per_million_tokens}/1M tokens)`);
console.log(`🎯 Agentes configurados: ${Object.keys(config.agents).length}`);

// Lista de arquivos de configuração dos agentes
const agentConfigs = [
  '.windsurf/settings.json',
  '.gemini/settings.json', 
  '.junie/mcp.json',
  '.cursor/settings.json'
];

// Atualizar cada configuração
agentConfigs.forEach(configFile => {
  const fullPath = path.join(__dirname, '../../', configFile);
  
  if (fs.existsSync(fullPath)) {
    try {
      let content = {};
      
      if (configFile.endsWith('.json')) {
        content = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
      }
      
      // Aplicar configuração gpt-4o-mini
      content.model = config.default_model.model;
      content.provider = config.default_model.provider;
      content.temperature = content.temperature || 0.7;
      content.max_tokens = config.quality_settings.max_tokens;
      
      fs.writeFileSync(fullPath, JSON.stringify(content, null, 2));
      console.log(`✅ ${configFile} atualizado`);
    } catch (error) {
      console.log(`❌ Erro em ${configFile}: ${error.message}`);
    }
  } else {
    console.log(`⚠️ ${configFile} não encontrado`);
  }
});

// Criar .env global
const envPath = path.join(__dirname, '../../.env.ai-global');
const envContent = `# Configuração Global AI - gpt-4o-mini
# Gerado em ${new Date().toISOString()}

# OpenAI (Modelo Padrão Global)
OPENAI_API_KEY=${process.env.OPENAI_API_KEY || 'sk-your-openai-key-here'}
OPENAI_MODEL=gpt-4o-mini

# Gemini (Fallback)
GEMINI_API_KEY=${process.env.GEMINI_API_KEY || 'AIzaSy-your-gemini-key'}

# Preferência Global
AI_PREFERENCE=openai

# Limites de Custo
MONTHLY_BUDGET_LIMIT=10.0
MAX_REQUESTS_PER_HOUR=1000

# Cache
ENABLE_AI_CACHE=true
CACHE_TTL=3600
`;

fs.writeFileSync(envPath, envContent);
console.log(`✅ .env.ai-global criado`);

// Estatísticas
const totalAgents = Object.keys(config.agents).length;
const monthlyCost = config.default_model.cost_per_million_tokens * 0.3; // 300k tokens/mês

console.log('\n📊 ESTATÍSTICAS DA CONFIGURAÇÃO:');
console.log(`🤖 Total de Agentes: ${totalAgents}`);
console.log(`💰 Custo estimado/mês: $${monthlyCost.toFixed(2)}`);
console.log(`🎯 Modelo: ${config.default_model.model}`);
console.log(`🔄 Fallbacks: ${config.fallback_chain.length} camadas`);
console.log(`💾 Cache: ${config.cost_optimization.enable_caching ? 'Ativado' : 'Desativado'}`);

console.log('\n🎉 CONFIGURAÇÃO GLOBAL APLICADA COM SUCESSO!');
console.log('📌 Todos os agentes agora usam gpt-4o-mini');
