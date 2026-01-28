import { GoogleGenerativeAI } from "@google/generative-ai";

// ============================================
// Script de prueba con Gemini
// ============================================

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "AIzaSyAKooss_hEFWu4RQyjK2bNtI8BxUWgB18g";

// Definición del tool para Gemini
const exam2p_query_audit_tool = {
  name: "exam2p_query_audit",
  description: "Consulta los registros de auditoría del sistema. Permite filtrar por límite de resultados, entidad o acción.",
  parameters: {
    type: "object",
    properties: {
      limit: {
        type: "number",
        description: "Número máximo de registros a retornar (opcional)",
      },
      entity: {
        type: "string",
        description: "Filtrar por nombre de entidad (opcional)",
      },
      action: {
        type: "string",
        enum: ["CREATED", "UPDATE", "DELETE"],
        description: "Filtrar por acción (opcional)",
      },
    },
    required: [],
  },
};

// Función que ejecuta el tool
async function executeQueryAudit(params: { limit?: number; entity?: string; action?: string }) {
  let url = "http://localhost:3001/exam2p-audit";
  const queryParams = new URLSearchParams();

  if (params.entity) queryParams.append("entity", params.entity);
  if (params.action) queryParams.append("action", params.action);

  if (queryParams.toString()) {
    url += `?${queryParams.toString()}`;
  }

  console.log(`📡 Llamando a: ${url}`);

  const response = await fetch(url);
  let data = (await response.json()) as any[];

  if (params.limit && params.limit > 0) {
    data = data.slice(0, params.limit);
  }

  return {
    success: true,
    count: data.length,
    data: data,
  };
}

async function main() {
  console.log("============================================");
  console.log("  Prueba de MCP Tool con Gemini");
  console.log("  Tool: exam2p_query_audit");
  console.log("============================================\n");

  // Primero probar el tool directamente
  console.log("📝 Probando tool exam2p_query_audit directamente...\n");
  try {
    const directResult = await executeQueryAudit({ limit: 5, action: "DELETE" });
    console.log("✅ Resultado del tool exam2p_query_audit:");
    console.log(JSON.stringify(directResult, null, 2));
    console.log("\n--- Tool funcionando correctamente ---\n");
  } catch (err: any) {
    console.log("❌ Error consultando audit service:", err.message);
    console.log("   Asegúrate que exam2p-audit-service esté corriendo en puerto 3001\n");
    return;
  }

  // Ahora probar con Gemini
  console.log("🤖 Probando integración con Gemini...\n");

  // Inicializar Gemini
  const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({
    model: "gemini-3-flash-preview",
    tools: [{ functionDeclarations: [exam2p_query_audit_tool] }] as any,
  });

  // Pregunta para Gemini
  const prompt = "¿Cuáles son los últimos 5 registros de auditoría de eliminaciones?";
  console.log(`🤖 Pregunta: ${prompt}\n`);

  try {
    const chat = model.startChat();
    const result = await chat.sendMessage(prompt);
    const response = result.response;

    // Verificar si Gemini quiere usar el tool
    const functionCall = response.functionCalls()?.[0];

    if (functionCall) {
      console.log(`🔧 Gemini solicita usar tool: ${functionCall.name}`);
      console.log(`📋 Parámetros: ${JSON.stringify(functionCall.args)}\n`);

      // Ejecutar el tool
      const toolResult = await executeQueryAudit(functionCall.args as any);
      console.log(`✅ Resultado del tool:`);
      console.log(JSON.stringify(toolResult, null, 2));

      // Enviar resultado a Gemini para respuesta final
      const result2 = await chat.sendMessage([
        {
          functionResponse: {
            name: functionCall.name,
            response: toolResult,
          },
        },
      ]);

      console.log(`\n🤖 Respuesta de Gemini:`);
      console.log(result2.response.text());
    } else {
      console.log(`🤖 Respuesta directa: ${response.text()}`);
    }
  } catch (error: any) {
    if (error.message.includes("API_KEY")) {
      console.log("⚠️  Necesitas configurar GEMINI_API_KEY");
      console.log("   Ejecuta: $env:GEMINI_API_KEY='tu-api-key'");
      console.log("\n📝 Probando tool directamente sin Gemini...\n");

      // Probar el tool directamente
      const result = await executeQueryAudit({ limit: 5, action: "DELETE" });
      console.log("✅ Resultado del tool exam2p_query_audit:");
      console.log(JSON.stringify(result, null, 2));
    } else {
      console.error("Error:", error.message);
    }
  }
}

main();
