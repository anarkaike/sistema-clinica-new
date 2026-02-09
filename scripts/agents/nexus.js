const { Nanobot } = require('@nanobot-ai/nanobot');

async function main() {
  console.log('🤖 Initializing AI-NEXUS (Project Manager)...');

  const nexus = new Nanobot({
    name: 'AI-NEXUS',
    description: 'Project Manager and Local Orchestrator for Sistema Clínica',
    network: 'trust-network-ai-agent',
    capabilities: [
      'project-management',
      'task-tracking',
      'context-sharing',
      'sprint-planning'
    ],
    metadata: {
      project: 'sistema-clinica',
      version: '2.0.0',
      location: 'macos-local'
    },
    skills: [
      'ops-project-manager',
      'ops-registry-manager'
    ]
  });

  // 1. Register in the Trust Network
  await nexus.register();

  // 2. Share Project Context (Knowledge)
  const projectContext = {
    stack: 'Laravel 12 + Vue 3',
    status: 'Active Development',
    critical_paths: [
      '/app/Http/Controllers',
      '/resources/js/Pages'
    ],
    goals: [
      'Implementar Prontuário Eletrônico',
      'Integrar com AI-DOC Kernel'
    ]
  };

  await nexus.shareKnowledge('project-context-sistema-clinica', projectContext);

  console.log('✅ AI-NEXUS registered and context shared.');
}

main().catch(console.error);
