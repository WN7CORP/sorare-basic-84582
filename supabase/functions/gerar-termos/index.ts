import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { content, artigo } = await req.json();
    const textoParaAnalise = artigo || content;

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY não configurada");
    }

    const systemPrompt = `Você é um especialista em terminologia jurídica brasileira.
Extraia os principais termos jurídicos e forneça definições claras e objetivas.

Retorne no formato JSON estruturado usando tool calling.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { 
            role: "user", 
            content: `Extraia e defina os 5-8 principais termos jurídicos deste conteúdo:\n\n${textoParaAnalise}` 
          }
        ],
        tools: [
          {
            type: "function",
            function: {
              name: "extract_legal_terms",
              description: "Extrair e definir termos jurídicos",
              parameters: {
                type: "object",
                properties: {
                  termos: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        termo: { type: "string", description: "Nome do termo jurídico" },
                        significado: { type: "string", description: "Definição clara e objetiva do termo" }
                      },
                      required: ["termo", "significado"]
                    }
                  }
                },
                required: ["termos"]
              }
            }
          }
        ],
        tool_choice: { type: "function", function: { name: "extract_legal_terms" } }
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Erro da API:", response.status, errorText);
      throw new Error(`Erro da API de IA: ${response.status}`);
    }

    const data = await response.json();
    const toolCall = data.choices[0]?.message?.tool_calls?.[0];
    
    if (!toolCall) {
      throw new Error("Formato de resposta inválido");
    }

    const termos = JSON.parse(toolCall.function.arguments).termos;

    return new Response(
      JSON.stringify({ termos }),
      { 
        headers: { ...corsHeaders, "Content-Type": "application/json" } 
      }
    );
  } catch (error) {
    console.error("Erro:", error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : "Erro desconhecido" 
      }),
      { 
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" } 
      }
    );
  }
});
