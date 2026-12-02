# Qualification gates

| Gate | Required observable evidence |
| --- | --- |
| Q01 MCP protocol | Server connection established through supported transport |
| Q02 View | continuation_test renders interactive UI |
| Q03 Manual send | One user-role message appears in the same conversation |
| Q04 Model response | Conversation contains JIPITI_ACK with expected iteration |
| Q05 Delayed send | User-role message appears after timer without a second gesture |
| Q06 Persistence | View remains usable across the model response |
| Q07 Bounded loop | Up to three messages accepted, and **each** model reply independently observed |
| Q08 External event | Not implemented; future GitHub/Logma adapter |

Mark unsupported modes BLOCKED and observed failures FAIL. ACCEPTED is partial evidence only. Record whether ChatGPT Chat or Work, account eligibility, consent prompts, exact source SHA, and SDK versions.

Local tests: npm run check. For host testing without ChatGPT, use the official MCP Apps basic host: https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/basic-host . This does **not** establish ChatGPT compatibility.

OpenAI's published custom MCP connection guide documents Business and Enterprise/Edu web workspace support: https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt . Plus/ordinary Chat mode may be blocked at registration, irrespective of standard MCP Apps message support.
