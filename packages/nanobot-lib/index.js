const fs = require('fs');
const path = require('path');

class Nanobot {
  constructor(config) {
    this.name = config.name;
    this.description = config.description || '';
    this.network = config.network || 'trust-network-ai-agent';
    this.capabilities = config.capabilities || [];
    this.knowledgeBase = config.knowledgeBase || null;
    this.tools = config.tools || ['inherit'];
    this.skills = config.skills || ['inherit'];
    this.metadata = config.metadata || {};
  }

  /**
   * Registers the agent in the Trust Network.
   * In this implementation, it creates a registration file that the Mothership can consume.
   */
  async register(networkName) {
    console.log(`[Nanobot] Registering ${this.name} to ${networkName || this.network}...`);
    
    const registrationData = {
      id: `agent-${this.name}-${Date.now()}`,
      name: this.name,
      description: this.description,
      capabilities: this.capabilities,
      network: networkName || this.network,
      timestamp: new Date().toISOString(),
      schema_version: "1.0.0",
      spec: {
        tools: this.tools,
        skills: this.skills,
        metadata: this.metadata
      }
    };

    // Simulate network registration by saving to a local "outgoing" registry
    // The Mothership (or user) will pick this up.
    const registryPath = path.resolve(process.cwd(), '.ai-workspace/communication/registry');
    if (!fs.existsSync(registryPath)) {
      fs.mkdirSync(registryPath, { recursive: true });
    }

    const filename = path.join(registryPath, `${this.name}.json`);
    fs.writeFileSync(filename, JSON.stringify(registrationData, null, 2));

    console.log(`[Nanobot] Registration artifact created at ${filename}`);
    return registrationData;
  }

  /**
   * Shares knowledge with the network.
   */
  async shareKnowledge(topic, data) {
    console.log(`[Nanobot] Sharing knowledge on topic: ${topic}`);
    const knowledgePath = path.resolve(process.cwd(), '.ai-workspace/communication/knowledge');
    if (!fs.existsSync(knowledgePath)) {
      fs.mkdirSync(knowledgePath, { recursive: true });
    }

    const payload = {
      source: this.name,
      topic: topic,
      data: data,
      timestamp: new Date().toISOString()
    };

    const filename = path.join(knowledgePath, `${topic}-${Date.now()}.json`);
    fs.writeFileSync(filename, JSON.stringify(payload, null, 2));
    console.log(`[Nanobot] Knowledge artifact created at ${filename}`);
  }
}

module.exports = { Nanobot };
