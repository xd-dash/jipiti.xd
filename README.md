# jipiti.xd

A bounded MCP Apps qualification harness for one question: can a ChatGPT host accept a user-role follow-up from an embedded app and produce another turn in the same conversation?

It does not call an OpenAI inference API. It does not yet listen for CI events, interpret workflow results, or run an engineering loop. The test buttons qualify host message submission only.

## Intended engineering loop

1. You give ChatGPT a bounded objective and authorize the work.
2. ChatGPT uses the tools already available in that conversation to inspect evidence, change code, and dispatch a qualification.
3. Huram and nix.xd run the pinned qualification and publish its evidence.
4. A future jipiti.xd relay will correlate the result to the active app view. The view will request a follow-up through the MCP Apps host bridge.
5. ChatGPT analyzes the result and starts the next attempt. The loop stops at the acceptance gates or configured limits.

ChatGPT owns engineering judgment. Existing GitHub tools, Huram, and nix.xd retain their current responsibilities. jipiti.xd is the message handoff. The relay and workflow callback are not implemented.

## Local development

Requires Node.js 22 or later and npm.

```sh
npm ci
make check
make serve
```

The MCP endpoint listens on `http://127.0.0.1:3001/mcp`; health is at `/healthz`. The server binds to localhost by default. To connect a remote ChatGPT host, expose it through a supported secure MCP tunnel or a properly authenticated HTTPS endpoint. Do not expose this unauthenticated test server publicly.

To inspect the local MCP protocol, run `npx @modelcontextprotocol/inspector`, select Streamable HTTP, and connect to `http://127.0.0.1:3001/mcp`. Check initialization, the tool list, tool call, and UI resource before testing ChatGPT.

## ChatGPT host qualification

Custom MCP access depends on account and workspace eligibility. OpenAI's current connection guide lists Business, Enterprise, and Edu; Plus is not listed. If the app cannot be connected in the target Chat mode, record the host gate as BLOCKED. A working standalone webpage does not establish a ChatGPT host connection.

When connected in an eligible Chat conversation:

1. Invoke `continuation_test` to render the app.
2. Confirm the panel reports that the MCP Apps bridge connected.
3. Press **Send once**. Verify a new message appears in that same transcript and confirm ChatGPT actually replies with `JIPITI_ACK`.
4. Only after that passes, test the delayed send and check that a model reply follows without another click.
5. Check app state after the reply. Then qualify a bounded run, verifying each response in the transcript.

A successful `ui/message` response records host acceptance. It does not prove a model response. The app cannot read assistant replies from the MCP Apps bridge.

See [qualification gates](docs/qualification.md), [architecture](docs/architecture.md), and [security boundaries](docs/security.md).

## CI and deployment

GitHub Actions runs on pushes and pull requests. It installs the locked npm dependency graph, builds the TypeScript app, runs unit tests, starts the MCP server, and checks live protocol initialization.

**Automated deployment is not configured.** The existing ChatGPT Site is a separate private test deployment and is not built from this GitHub repository. The Site URL is useful for previewing the page; opening it directly does not provide a ChatGPT host bridge. Choose a production HTTPS host before adding a deploy workflow.

## Current limits

- The app view sends only an explicit test prompt; it does not automatically submit on load.
- A delay timer is best-effort and requires the view to remain active.
- No external event relay, durable run store, callback authentication, or run-to-view correlation is implemented.
- No claim of unattended continuation or Plus/ordinary Chat compatibility has passed qualification.
