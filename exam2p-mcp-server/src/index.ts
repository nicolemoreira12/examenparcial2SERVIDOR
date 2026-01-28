import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// Crear servidor MCP
const server = new McpServer({
  name: "exam2p-mcp-server",
  version: "1.0.0",
});

// ============================================
// TOOL: exam2p_query_audit
// ============================================
server.tool(
  "exam2p_query_audit",
  "Consulta los registros de auditoría del sistema. Permite filtrar por límite de resultados.",
  {
    limit: z.number().optional().describe("Número máximo de registros a retornar (opcional)"),
    entity: z.string().optional().describe("Filtrar por nombre de entidad (opcional)"),
    action: z.string().optional().describe("Filtrar por acción: CREATED, UPDATE, DELETE (opcional)"),
  },
  async ({ limit, entity, action }) => {
    try {
      // Construir URL con parámetros
      let url = "http://localhost:3001/exam2p-audit";
      const params = new URLSearchParams();
      
      if (entity) params.append("entity", entity);
      if (action) params.append("action", action);
      
      if (params.toString()) {
        url += `?${params.toString()}`;
      }

      console.error(`[exam2p_query_audit] Consultando: ${url}`);

      // Llamar al endpoint GET /exam2p-audit
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
      }

      let auditLogs: any[] = await response.json();

      // Aplicar límite si se especificó
      if (limit && limit > 0) {
        auditLogs = auditLogs.slice(0, limit);
      }

      console.error(`[exam2p_query_audit] Encontrados ${auditLogs.length} registros`);

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({
              success: true,
              count: auditLogs.length,
              data: auditLogs,
            }, null, 2),
          },
        ],
      };
    } catch (error: any) {
      console.error(`[exam2p_query_audit] Error: ${error.message}`);
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({
              success: false,
              error: error.message,
            }, null, 2),
          },
        ],
        isError: true,
      };
    }
  }
);

// Iniciar servidor
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("🚀 exam2p-mcp-server iniciado");
}

main().catch(console.error);
