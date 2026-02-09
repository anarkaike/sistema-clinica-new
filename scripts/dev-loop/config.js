#!/usr/bin/env node

/**
 * Configuração Central - Development Loop
 * 
 * Centraliza todas as configurações para o ciclo de desenvolvimento
 * ClickUp ↔ Agentes IA ↔ OpenHands
 */

require('dotenv').config({ path: '../../../.env' });

module.exports = {
  // ClickUp Configuration
  clickup: {
    apiToken: process.env.CLICKUP_API_TOKEN || '',
    workspaceId: process.env.CLICKUP_WORKSPACE_ID || '',
    listId: process.env.CLICKUP_LIST_ID || '',
    
    // Status mapping (ClickUp → Local)
    statusMap: {
      'backlog': 'backlog',
      'triagem': 'triage',
      'sprint ready': 'sprint_ready',
      'em dev': 'in_progress',
      'review': 'review',
      'qa/hmg': 'qa',
      'done': 'completed'
    },
    
    // Priority mapping
    priorityMap: {
      'urgent': 1,
      'high': 2,
      'normal': 3,
      'low': 4
    }
  },

  // Redis Configuration
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: process.env.REDIS_PORT || 6379,
    password: process.env.REDIS_PASSWORD || null, // Redis não requer senha
    db: process.env.REDIS_DB || 0,
    
    // Queue names
    queues: {
      tasks: 'dev-loop:tasks',
      results: 'dev-loop:results',
      gates: 'dev-loop:gates',
      deployments: 'dev-loop:deployments'
    }
  },

  // OpenHands Configuration
  openhands: {
    baseUrl: process.env.OPENHANDS_URL || 'http://localhost:3000',
    apiToken: process.env.OPENHANDS_TOKEN || 'simulated-token',
    
    // Agentes disponíveis no OpenHands
    agents: {
      'AI-PHOENIX': ['vue', 'laravel', 'architecture', 'fullstack'],
      'AI-NEBULOSA': ['testing', 'debugging', 'quality', 'e2e'],
      'AI-LEIPZIG': ['i18n', 'documentation', 'translation'],
      'AI-LIRA': ['integration', 'strategy', 'automation'],
      'AI-SENTINEL': ['security', 'devops', 'docker', 'ci_cd'],
      'AI-HEALER': ['database', 'postgres', 'migrations', 'performance'],
      'AI-SPARK': ['ux', 'css', 'tailwind', 'accessibility']
    },
    
    // Modo simulação para testes
    simulation: process.env.OPENHANDS_SIMULATION === 'true' || true
  },

  // Telegram Configuration
  telegram: {
    botToken: process.env.TELEGRAM_BOT_TOKEN || '',
    chatId: process.env.TELEGRAM_CHAT_ID || '',
    
    // Comandos de gate
    gateCommands: {
      approve: '/approve',
      reject: '/reject',
      split: '/split',
      defer: '/defer',
      deploy: '/deploy'
    }
  },

  // Deployment Configuration
  deployment: {
    environments: {
      hmg: {
        name: 'HMG',
        url: 'https://hmg.alphaclinics.servinder.com.br',
        container: 'sistema-clinica-hmg-app'
      },
      prod: {
        name: 'PROD',
        url: 'https://alphaclinics.servinder.com.br',
        container: 'sistema-clinica-prod-app'
      }
    },
    
    // Auto-deploy rules
    autoDeploy: {
      enabled: true,
      requireTests: true,
      requireReview: false, // Apenas para HMG
      environments: ['hmg'] // PROD requer aprovação manual
    }
  },

  // Status Gates Configuration
  gates: {
    // Status que precisam de aprovação humana
    requireApproval: ['triagem', 'review', 'qa/hmg'],
    
    // Status que podem ser automáticos
    automatic: ['backlog', 'sprint ready', 'em dev', 'done'],
    
    // Timeout para gates (em minutos)
    timeout: {
      triagem: 1440, // 24 horas
      review: 480,   // 8 horas
      qa: 240        // 4 horas
    }
  },

  // Logging
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    file: '../../../.ai-workspace/ecosystem/dev-loop.log',
    maxSize: '10MB',
    maxFiles: 5
  },

  // Performance
  performance: {
    // Polling interval (ms)
    clickupPollingInterval: 30000, // 30 segundos
    
    // Queue processing interval (ms)
    queueProcessingInterval: 5000, // 5 segundos
    
    // Concurrent tasks per agent
    maxConcurrentTasks: 3,
    
    // Task timeout (minutes)
    taskTimeout: 120 // 2 horas
  }
};