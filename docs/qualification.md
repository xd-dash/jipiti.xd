# Qualification gates

Test one gate at a time. A passing server test does not imply the ChatGPT host supports follow-up messages.

| Gate | Test | Pass evidence |
| --- | --- | --- |
| Q00 | Account and Chat-mode eligibility | The custom MCP app can be connected in the intended ChatGPT workspace and conversation |
| Q01 | MCP protocol | Inspector initializes the server and lists the expected tool and resource |
| Q02 | View rendering | ChatGPT renders the app from the tool result in the target conversation |
| Q03 | Manual host send | `App.sendMessage()` is accepted and a message appears in that same transcript |
| Q04 | Model response | ChatGPT replies to the new message in the transcript with the expected acknowledgement |
| Q05 | Delayed send | A scheduled send succeeds without another click, followed by an observed model response |
| Q06 | View lifecycle | The app remains usable across a model turn and preserves the correct run state |
| Q07 | Bounded continuation | Up to three result/response cycles complete; each model response is checked in the transcript |
| Q08 | External event | A signed simulated workflow result reaches the correct active view and triggers a follow-up |

Record host, Chat/Work mode, account eligibility, consent prompts, exact source SHA, and SDK versions. Mark unsupported behavior BLOCKED; mark observed failures FAIL.

## Evidence semantics

- `ACCEPTED` means the host returned success for `ui/message`. It is partial evidence, not a model reply.
- A model response passes only when it is visible in the same conversation and matches the expected acknowledgement and iteration.
- A burst of timer-driven messages is a bridge diagnostic. It does not prove the workflow-driven engineering loop.

The official [MCP Inspector](https://github.com/modelcontextprotocol/inspector) can validate server initialization, tool schemas, and resource reads locally. The official [MCP Apps basic host](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/basic-host) can validate UI bridge behavior in a compatible host. Neither proves ChatGPT product eligibility or ChatGPT-specific behavior.

## Current status

The server and UI are implemented, but ChatGPT host continuation is not qualified. The current Plus account showed **Host not connected**. OpenAI's published custom MCP guide lists Business, Enterprise, and Edu workspace support; Plus is not listed. Treat Q00 as BLOCKED until the app is tested in an eligible ChatGPT workspace. Do not build the event relay before Q03–Q06 pass.
