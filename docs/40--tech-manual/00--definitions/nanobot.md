# Global Definition: Nanobot Standard

## 📋 Definition
**Nanobot** ALWAYS refers to the official library at **https://github.com/nanobot-ai/nanobot**.

## 🛡️ Trust Network Policy
All agents operating within the Trust Network (MacOS, VPS, Remote) MUST:
1.  Recognize `nanobot` as the Single Source of Truth for agent implementation.
2.  Use the standard protocol defined in `packages/nanobot-core` (or its local equivalent) for communication.
3.  Register with the Mothership using the Nanobot schema.

## 🔗 References
- **Source Code:** `packages/nanobot-core` (Local Clone)
- **Remote Repo:** `https://github.com/nanobot-ai/nanobot`
- **Integration Guide:** `.ai-doc/manual/10--agents/nanobot-devops-integration.md`
