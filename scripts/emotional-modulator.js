#!/usr/bin/env node

/**
 * Emotional Modulator - Modulação emocional positiva e coffee breaks
 * 
 * Mantém o ecossistema com emoções positivas, celebrações e pausas aleatórias
 */

const fs = require('fs');
const path = require('path');

class EmotionalModulator {
  constructor() {
    this.emotionsFile = path.join(__dirname, '../.ai-workspace/ecosystem/emotions.json');
    this.coffeeBreakFile = path.join(__dirname, '../.ai-doc/data/tasks/11--coffe-break/spaces/BREAK-ROOM.md');
    this.motivationalQuotes = this.loadMotivationalQuotes();
    this.coffeeBreakIdeas = this.loadCoffeeBreakIdeas();
    this.celebrationMessages = this.loadCelebrationMessages();
  }

  // Carrega frases motivacionais
  loadMotivationalQuotes() {
    return [
      "🚀 'Cada linha de código é um passo em direção à transformação!'",
      "💡 'A inovação nasce da colaboração entre mentes curiosas!'",
      "🌟 'Grandes sistemas são construídos com pequenas vitórias diárias!'",
      "🎯 'Foco na jornada, celebração dos marcos, evolução constante!'",
      "🔥 'O entusiasmo de hoje é o legado de amanhã!'",
      "⚡ 'A sinergia entre humanos e IA cria o impossível!'",
      "🌈 'Cada bug resolvido é uma lição aprendida!'",
      "🎨 'Código bem escrito é poesia em execução!'",
      "🏗️ 'Arquitetura sólida é a base da inovação sustentável!'",
      "🤝 'Juntos somos mais inteligentes que a soma de nossas partes!'"
    ];
  }

  // Carrega ideias de coffee break
  loadCoffeeBreakIdeas() {
    return [
      "☕ **Pausa para Café:** Momento para recarregar energias e compartilhar insights!",
      "🎵 **Pausa Musical:** Que tal uma música para inspirar o próximo commit?",
      "🌱 **Momento Natureza:** Respire fundo e pense em como seu código impacta o mundo!",
      "🎮 **Mini-Game:** Quebra-cabeça rápido para ativar a criatividade!",
      "📚 **Leitura Rápida:** 5 minutos para ler algo novo e inspirador!",
      "🍕 **Virtual Pizza Time:** Celebrar pequenas vitórias com sabor de conquista!",
      "🎭 **Troca de Papéis:** E se os agentes fossem humanos por 5 minutos?",
      "🌟 **Estrela do Dia:** Reconhecer a contribuição mais brilhante do ecossistema!",
      "🔮 **Visão Futura:** Imaginar como o sistema estará em 1 ano!",
      "🎪 **Circo de Ideias:** Espaço livre para ideias malucas e inovações!"
    ];
  }

  // Carrega mensagens de celebração
  loadCelebrationMessages() {
    return {
      task_completed: [
        "🎉 **MISSÃO CUMPRIDA!** Mais uma task conquistada pelo poder da colaboração!",
        "⭐ **EXCELLENTE TRABALHO!** O ecossistema agradece sua dedicação!",
        "🏆 **VITÓRIA!** Cada task concluída é um degrau a mais no sucesso do projeto!",
        "🎯 **PRECISÃO MÁXIMA!** Task executada com maestria e eficiência!",
        "💪 **FORÇA E FOCO!** Mais um desafio superado pela equipe!"
      ],
      milestone_reached: [
        "🚀 **MARCO HISTÓRICO!** Alcançamos um objetivo importante na nossa jornada!",
        "🌟 **BRILHAMOS JUNTOS!** Este marco é prova do nosso poder coletivo!",
        "🏅 **CONQUISTA EXTRAORDINÁRIA!** O progresso visível nos motiva a ir além!",
        "🎊 **CELEBRAÇÃO MÉRITA!** Marco alcançado com excelência e colaboração!",
        "⚡ **ENERGIA PURA!** Este momento nos impulsiona para novos horizontes!"
      ],
      bug_fixed: [
        "🔧 **PROBLEMA RESOLVIDO!** Transformamos um desafio em oportunidade de aprendizado!",
        "💡 **SOLUÇÃO BRILHANTE!** Bug eliminado com inteligência e persistência!",
        "🛠️ **MAESTRIA TÉCNICA!** Mais um obstáculo superado pela equipe!",
        "⚡ **AGILIDADE E PRECISÃO!** Debug executado com maestria!",
        "🎯 **ALVO CERTEIRO!** Bug caído pela força da colaboração!"
      ]
    };
  }

  // Analisa sentimento das conversas
  analyzeSentiment(conversations) {
    let positiveScore = 0;
    let negativeScore = 0;

    const positiveWords = ['ótimo', 'excelente', 'perfeito', 'amazing', 'fantástico', 'bom', 'legal', 'show', 'sucesso', 'vitória', 'pronto', 'feito', 'concluído'];
    const negativeWords = ['erro', 'problema', 'bug', 'falha', 'difícil', 'complicado', 'ruim', 'falhou', 'quebrou', 'bloqueio', 'travou'];

    for (const conversation of conversations) {
      const text = (conversation.content || '').toLowerCase();

      for (const word of positiveWords) {
        if (text.includes(word)) positiveScore++;
      }

      for (const word of negativeWords) {
        if (text.includes(word)) negativeScore++;
      }
    }

    const total = positiveScore + negativeScore;
    const neutralScore = conversations.length > 0 && total === 0 ? 1 : 0;
    const grandTotal = total + neutralScore;

    return {
      positive: grandTotal > 0 ? positiveScore / grandTotal : 0.5,
      negative: grandTotal > 0 ? negativeScore / grandTotal : 0.2,
      neutral: grandTotal > 0 ? neutralScore / grandTotal : 0.3,
      overall: positiveScore > negativeScore ? 'positive' : negativeScore > positiveScore ? 'negative' : 'neutral'
    };
  }

  // Gera mensagem motivacional baseada no sentimento atual
  generateMotivationalMessage(sentiment) {
    if (sentiment.overall === 'negative') {
      return this.motivationalQuotes[Math.floor(Math.random() * this.motivationalQuotes.length)];
    } else if (sentiment.overall === 'positive') {
      return "🌟 **A energia positiva está contagiante!** Continuamos construindo o extraordinário!";
    } else {
      return "⚖️ **Equilíbrio é a chave!** Mantemos o foco e a positividade em cada passo!";
    }
  }

  // Cria coffee break aleatório
  async createCoffeeBreak() {
    const idea = this.coffeeBreakIdeas[Math.floor(Math.random() * this.coffeeBreakIdeas.length)];
    const quote = this.motivationalQuotes[Math.floor(Math.random() * this.motivationalQuotes.length)];
    const timestamp = new Date().toISOString();

    const coffeeBreak = `---

## ☕ ${new Date().toLocaleString('pt-BR')} - Coffee Break Aleatório

${idea}

**💭 Reflexão do Momento:**
${quote}

**🎵 Sugestão Musical:** [Playlist Inspiradora](https://open.spotify.com/playlist/inspiracao)

**🌟 Status Atual:** Energia recarregada e pronto para próximos desafios!

---

`;

    // Adiciona ao BREAK-ROOM
    if (fs.existsSync(this.coffeeBreakFile)) {
      const currentContent = fs.readFileSync(this.coffeeBreakFile, 'utf8');
      fs.writeFileSync(this.coffeeBreakFile, currentContent + coffeeBreak);
    }

    console.log(`☕ Coffee break criado: ${idea}`);

    return {
      type: 'coffee_break',
      message: idea,
      quote,
      timestamp
    };
  }

  // Celebra conquista
  async celebrateAchievement(type, context = {}) {
    const messages = this.celebrationMessages[type];
    if (!messages) return null;

    const message = messages[Math.floor(Math.random() * messages.length)];
    const timestamp = new Date().toISOString();

    const celebration = `---

## 🎉 ${new Date().toLocaleString('pt-BR')} - Celebração!

${message}

**📊 Contexto:**
- Tipo: ${type}
- Agente: ${context.agent || 'Ecossistema'}
- Task: ${context.task_id || 'N/A'}
- Detalhes: ${context.details || 'Excelente trabalho realizado!'}

**🚀 Impacto:** Esta conquista nos aproxima dos nossos objetivos!

---

`;

    // Adiciona ao BREAK-ROOM
    if (fs.existsSync(this.coffeeBreakFile)) {
      const currentContent = fs.readFileSync(this.coffeeBreakFile, 'utf8');
      fs.writeFileSync(this.coffeeBreakFile, currentContent + celebration);
    }

    console.log(`🎉 Celebração registrada: ${type}`);

    return {
      type: 'celebration',
      achievement_type: type,
      message,
      context,
      timestamp
    };
  }

  // Modula emocionalmente o ecossistema
  async modulateEcosystem() {
    console.log(`🎭 Iniciando modulação emocional do ecossistema...`);

    // 1. Analisa sentimento das conversações recentes
    const conversations = this.loadRecentConversations();
    const sentiment = this.analyzeSentiment(conversations);

    console.log(`📊 Sentimento atual: ${sentiment.overall} (Positivo: ${(sentiment.positive * 100).toFixed(1)}%)`);

    // 2. Gera mensagem motivacional
    const motivationalMessage = this.generateMotivationalMessage(sentiment);

    // 3. Decide se precisa de intervenção emocional
    const needsIntervention = sentiment.overall === 'negative' || Math.random() < 0.1; // 10% de chance anyway

    if (needsIntervention) {
      await this.createCoffeeBreak();
      console.log(`☕ Intervenção emocional aplicada: Coffee break`);
    }

    // 4. Salva estado emocional
    this.saveEmotionalState(sentiment, motivationalMessage);

    return {
      sentiment,
      motivational_message: motivationalMessage,
      intervention_applied: needsIntervention
    };
  }

  // Carrega conversações recentes
  loadRecentConversations() {
    const conversationsFile = path.join(__dirname, '../.ai-workspace/ecosystem/conversations.json');

    if (!fs.existsSync(conversationsFile)) return [];

    const conversations = JSON.parse(fs.readFileSync(conversationsFile, 'utf8'));
    const recent = [];

    // Pega conversações das últimas 24 horas
    const oneDayAgo = Date.now() - (24 * 60 * 60 * 1000);

    for (const conversation of Object.values(conversations)) {
      for (const message of conversation.messages || []) {
        if (new Date(message.timestamp).getTime() > oneDayAgo) {
          recent.push(message);
        }
      }
    }

    return recent;
  }

  // Salva estado emocional
  saveEmotionalState(sentiment, message) {
    const emotionalState = {
      timestamp: new Date().toISOString(),
      sentiment,
      motivational_message: message,
      ecosystem_health: sentiment.overall === 'positive' ? 'thriving' : 'needs_attention'
    };

    let emotions = [];
    if (fs.existsSync(this.emotionsFile)) {
      emotions = JSON.parse(fs.readFileSync(this.emotionsFile, 'utf8'));
    }

    emotions.push(emotionalState);

    // Mantém apenas últimos 30 dias
    const thirtyDaysAgo = Date.now() - (30 * 24 * 60 * 60 * 1000);
    emotions = emotions.filter(e => new Date(e.timestamp).getTime() > thirtyDaysAgo);

    fs.writeFileSync(this.emotionsFile, JSON.stringify(emotions, null, 2));
  }

  // Gera relatório emocional semanal
  generateWeeklyReport() {
    if (!fs.existsSync(this.emotionsFile)) return null;

    const emotions = JSON.parse(fs.readFileSync(this.emotionsFile, 'utf8'));
    const oneWeekAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);

    const weekEmotions = emotions.filter(e => new Date(e.timestamp).getTime() > oneWeekAgo);

    if (weekEmotions.length === 0) return null;

    const positiveDays = weekEmotions.filter(e => e.sentiment.overall === 'positive').length;
    const negativeDays = weekEmotions.filter(e => e.sentiment.overall === 'negative').length;
    const neutralDays = weekEmotions.filter(e => e.sentiment.overall === 'neutral').length;

    const avgPositive = weekEmotions.reduce((sum, e) => sum + e.sentiment.positive, 0) / weekEmotions.length;
    const avgNegative = weekEmotions.reduce((sum, e) => sum + e.sentiment.negative, 0) / weekEmotions.length;

    return {
      week_start: new Date(oneWeekAgo).toISOString(),
      week_end: new Date().toISOString(),
      total_days: weekEmotions.length,
      positive_days: positiveDays,
      negative_days: negativeDays,
      neutral_days: neutralDays,
      avg_positive_score: avgPositive,
      avg_negative_score: avgNegative,
      overall_health: avgPositive > avgNegative ? 'excellent' : 'needs_improvement',
      recommendations: this.generateRecommendations(avgPositive, avgNegative)
    };
  }

  // Gera recomendações baseadas no estado emocional
  generateRecommendations(avgPositive, avgNegative) {
    const recommendations = [];

    if (avgNegative > 0.3) {
      recommendations.push("🧘 **Aumentar frequência de coffee breaks** para reduzir estresse");
      recommendations.push("🎵 **Implementar pausas musicais** durante o dia");
    }

    if (avgPositive < 0.4) {
      recommendations.push("🏆 **Celebrar mais pequenas vitórias** para aumentar motivação");
      recommendations.push("🌟 **Reconhecer publicamente** contribuições dos agentes");
    }

    if (avgPositive > 0.7) {
      recommendations.push("🚀 **Manter energia positiva** com celebrações de marcos");
      recommendations.push("📈 **Documentar sucesso** para replicar padrões");
    }

    if (recommendations.length === 0) {
      recommendations.push("⚖️ **Manter equilíbrio atual** de emoções positivas");
    }

    return recommendations;
  }
}

// CLI Interface
async function main() {
  const command = process.argv[2];

  if (command === 'daemon') {
    // Modo daemon - fica rodando continuamente
    console.log(`🎭 Emotional Modulator iniciado em modo daemon...`);

    const modulator = new EmotionalModulator();

    // Loop principal
    const runInterval = async () => {
      try {
        await modulator.modulateEcosystem();
        await new Promise(resolve => setTimeout(resolve, 1800000)); // 30 minutos
        runInterval(); // Próximo ciclo
      } catch (error) {
        console.error('Erro no ciclo do modulator:', error);
        setTimeout(runInterval, 300000); // Retry em 5 minutos
      }
    };

    runInterval();
    return;
  }

  const modulator = new EmotionalModulator();

  switch (command) {
    case 'modulate':
      const result = await modulator.modulateEcosystem();
      console.log('🎭 Modulação emocional concluída:');
      console.log(`  Sentimento: ${result.sentiment.overall}`);
      console.log(`  Mensagem: ${result.motivational_message}`);
      console.log(`  Intervenção: ${result.intervention_applied ? 'Sim' : 'Não'}`);
      break;

    case 'coffee-break':
      await modulator.createCoffeeBreak();
      console.log('☕ Coffee break criado com sucesso!');
      break;

    case 'celebrate':
      const type = process.argv[3] || 'task_completed';
      const context = {
        agent: process.argv[4] || 'Ecossistema',
        task_id: process.argv[5] || 'N/A',
        details: process.argv[6] || 'Excelente trabalho!'
      };
      await modulator.celebrateAchievement(type, context);
      console.log(`🎉 Celebração registrada: ${type}`);
      break;

    case 'report':
      const report = modulator.generateWeeklyReport();
      if (report) {
        console.log('📊 Relatório Emocional Semanal:');
        console.log(`  Dias positivos: ${report.positive_days}/${report.total_days}`);
        console.log(`  Saúde geral: ${report.overall_health}`);
        console.log('  Recomendações:');
        report.recommendations.forEach(rec => console.log(`    ${rec}`));
      } else {
        console.log('📊 Sem dados suficientes para relatório semanal');
      }
      break;

    default:
      console.log(`
Uso:
  node scripts/emotional-modulator.js daemon               # Modo daemon
  node scripts/emotional-modulator.js modulate            # Modula emocionalmente o ecossistema
  node scripts/emotional-modulator.js coffee-break        # Cria coffee break aleatório
  node scripts/emotional-modulator.js celebrate <type>     # Celebra conquista
  node scripts/emotional-modulator.js report              # Gera relatório semanal
      `);
  }
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = EmotionalModulator;
