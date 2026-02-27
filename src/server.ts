import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { readFileHandler, inspectSchemaHandler, runTestHandler, analyzePerfHandler } from "./handlers/index.js";

export const mcpServer = new Server(
  { name: "cli-dev-assistant", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

mcpServer.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "read_file",
      description: "Read a project file",
      inputSchema: { type: "object", properties: { path: { type: "string" } }, required: ["path"] },
    },
    { name: "inspect_schema", description: "Inspect database schema", inputSchema: { type: "object", properties: {} } },
    { name: "run_test", description: "Run project tests", inputSchema: { type: "object", properties: {} } },
    { name: "analyze_perf", description: "Analyze performance", inputSchema: { type: "object", properties: {} } },
  ],
}));

mcpServer.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  switch (name) {
    case "read_file": return readFileHandler(String(args?.path));
    case "inspect_schema": return inspectSchemaHandler();
    case "run_test": return runTestHandler();
    case "analyze_perf": return analyzePerfHandler();
    default: throw new Error(`Unknown tool: ${name}`);
  }
});

// Run stdio transport if executed directly
if (process.argv[1] && process.argv[1].endsWith('server.ts')) {
  console.error("Starting MCP Stdio Server...");
  const transport = new StdioServerTransport();
  mcpServer.connect(transport).catch(console.error);
}
