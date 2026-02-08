# 🌐 Secure AI Agent Registry Architecture

## 🎯 Objective
Establish a secure, centralized registry to track all AI Agents (Identity, Status, Location) across all environments (Local, Dev, VPS, Prod) and devices.

## 🏗️ Architecture

### 1. The "Existential Map" (Central Registry)
A centralized database table (or microservice) hosted in the production (or management) environment.

**Schema (`ai_agent_registry`):**
| Column | Type | Description |
| :--- | :--- | :--- |
| `id` | UUID | Unique Agent ID (generated once per environment) |
| `hostname` | String | Machine name (e.g., `vps-prod-01`, `macbook-junio`) |
| `env_type` | Enum | `local`, `dev`, `hmg`, `prod` |
| `ip_address` | String | Last known IP (masked/internal) |
| `active_persona` | String | Current active persona (e.g., `AI-NEXUS`) |
| `last_seen_at` | Timestamp | Heartbeat timestamp |
| `status` | Enum | `idle`, `working`, `error`, `offline` |
| `public_key` | Text | For signature verification (Security) |

### 2. Agent Identity (The "Soul" File)
Each environment has a local identity file that is **never** committed to Git (added to `.gitignore`).

**File:** `.ai-workspace/identity.json`
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "secret_key": "sk_...",
  "created_at": "2026-02-08T10:00:00Z"
}
```

### 3. Communication Protocol (Heartbeat)
Agents periodically (e.g., every 5 mins or on task start/end) send a "Heartbeat" to the Central Registry.

**Endpoint:** `POST /api/_boost/agent/heartbeat`
**Payload:**
```json
{
  "id": "550e8400-...",
  "status": "working",
  "current_task": "Fixing bug #123",
  "signature": "hmac_sha256(payload, secret_key)"
}
```

## 🔒 Security Measures
1.  **Authentication**: Each agent is authenticated via a signed payload (HMAC) using a secret key generated during the initial "Handshake".
2.  **Isolation**: Local dev agents cannot modify Production agent records.
3.  **Audit Log**: All state changes are logged.

## 🚀 Implementation Plan

### Phase 1: Local Identity
- [ ] Create `ops identity init` command to generate UUID.
- [ ] Add `.ai-workspace/identity.json` to `.gitignore`.

### Phase 2: Central API (Laravel)
- [ ] Create Migration `ai_agent_registry`.
- [ ] Create API Endpoint `/_boost/agent/heartbeat`.
- [ ] Implement Signature Verification Middleware.

### Phase 3: Sync (The "Map")
- [ ] Implement `ops sync heartbeat` command.
- [ ] Add to Cron (VPS) and `postinstall` (Local).
- [ ] Create Dashboard to visualize the "Existential Map".

---

## ☁️ Accessing the VPS Map
If a "Mapa Existencial" already exists on the VPS:
1.  **Direct Access**: Requires SSH Key.
    ```bash
    ssh user@vps "cat /path/to/map.json"
    ```
2.  **Reverse Sync**: The VPS should push this file to a private storage (S3) or commit a sanitized version to a `monitoring` branch.
