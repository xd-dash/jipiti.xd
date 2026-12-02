# jipiti.xd

An experimental MCP Apps harness to qualify whether a ChatGPT-hosted app can submit a user-role follow-up into the *same* conversation. It does not call the OpenAI inference API, extract cookies, control a Chrome DOM, or dispatch GitHub workflows. **Unattended continuation has not yet been qualified.**

## Local development

Requires Node.js 22+, npm and an MCP Apps-compatible host.

    nix develop      # optional: reproducible development tools
    npm install
    npm run check
    npm run serve

Local Streamable HTTP endpoint: http://127.0.0.1:3001/mcp. Health endpoint: http://127.0.0.1:3001/healthz.

The server binds to localhost by default. Use a supported Secure MCP Tunnel or appropriately authenticated HTTPS proxy to connect a remote ChatGPT host. Never publish this unauthenticated experimental endpoint directly.

## Manual qualification

1. Connect the MCP endpoint to a host that permits custom MCP Apps.
2. Invoke the tool named continuation_test to open the view.
3. Press **Send once**; confirm the same conversation receives a new user-role message, then look for JIPITI_ACK with the expected iteration.
4. Press **Send after delay**; check that it submits after 10 seconds without a second gesture.
5. Run a bounded sequence of up to three submissions, checking actual model responses between sends. Host acceptance alone does not establish turn completion.
6. Download the deterministic log and record host, chat mode, account eligibility, consent prompts and view persistence.

**Current ChatGPT support limitation:** OpenAI's published custom MCP connection guidance describes Business and Enterprise/Edu workspaces. Classic Chat mode and Plus availability are not established. If registration is unavailable, record BLOCKED instead of treating this as a working autonomous agent.

The first release intentionally has no GitHub/Logma adapter. Event ingestion, acknowledgement, deduplication, conversation routing, and durable checkpoints require separate qualification.

See docs/architecture.md, docs/qualification.md, docs/security.md and AGENTS.md.
