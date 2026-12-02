# Architecture

The initial system is a stateless MCP server registering a single tool, continuation_test, and an associated MCP Apps UI resource, ui://jipiti/qualification.html. The iframe connects to the host using @modelcontextprotocol/ext-apps and sends user-role messages via app.sendMessage.

    MCP host -> continuation_test tool -> embedded qualification view
         ^                                    |
         +----------- app.sendMessage() ------+

The local qualification log records host ACCEPTED/REJECTED results, not model response acknowledgements. The iframe has no guaranteed persistent background lifecycle. No inference API token is used by this code.

Future integration must preserve established boundaries: Huram owns dispatch, Smoke owns executable workflows and device credential operations, nix.xd owns generic execution, Agni owns topology, Logma is an optional event transport, and jipiti.xd owns ChatGPT-host continuation. MCP message acceptance is not evidence of workflow completion.
