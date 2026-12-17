
import express from "express";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { createMcpExpressApp } from "@modelcontextprotocol/sdk/server/express.js";

const app = createMcpExpressApp({ host: "0.0.0.0" });

app.get("/", (req, res) => {
  res.send("AI Auto Uploader is running!");
});

app.post("/mcp", async (req, res) => {
  const server = new McpServer({
    name: "ai-auto-uploader",
    version: "1.0.0"
  });

  server.registerTool(
    "check_status",
    {
      description: "Check uploader server status",
      inputSchema: {}
    },
    async () => ({
      content: [{
        type: "text",
        text: "AI Auto Uploader connected!"
      }]
    })
  );

  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined
  });

  await server.connect(transport);
  await transport.handleRequest(req, res, req.body);
});

app.listen(process.env.PORT || 3000, "0.0.0.0");
