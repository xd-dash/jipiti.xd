import { readFile } from "node:fs/promises";
import { registerAppResource, registerAppTool, RESOURCE_MIME_TYPE } from "@modelcontextprotocol/ext-apps/server";
import { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

const resourceUri = "ui://jipiti/qualification.html";

export function createServer(): McpServer {
  const server = new McpServer({ name: "jipiti.xd", version: "0.1.0" });
  registerAppTool(server, "continuation_test", {
    title: "Open continuation qualification",
    description: "Open an interactive panel to qualify sending a user-role follow-up into the current conversation. This tool never sends a message automatically.",
    inputSchema: z.object({}),
    _meta: { ui: { resourceUri } }
  }, async () => ({
    content: [{ type: "text", text: "jipiti.xd qualification panel. Start a test explicitly in the view; no ChatGPT host behavior has been qualified." }]
  }));
  registerAppResource(server, resourceUri, resourceUri, { mimeType: RESOURCE_MIME_TYPE }, async () => ({
    contents: [{ uri: resourceUri, mimeType: RESOURCE_MIME_TYPE, text: await readFile(new URL("./dist/mcp-app.html", import.meta.url), "utf8") }]
  }));
  return server;
}
