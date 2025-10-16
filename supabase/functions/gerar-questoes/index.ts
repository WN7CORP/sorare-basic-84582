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

    const systemPrompt = `Você é um professor especializado em criar questões de múltipla escolha sobre direito brasileiro.
Crie questões objetivas, claras e educacionais no estilo de concursos públicos e OAB.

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
            content: `Crie 5 questões de múltipla escolha sobre este conteúdo jurídico:\n\n${textoParaAnalise}` 
          }
        ],
        tools: [
          {
            type: "function",
            function: {
              name: "create_questions",
              description: "Criar questões de múltipla escolha",
              parameters: {
                type: "object",
                properties: {
                  questions: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        question: { type: "string", description: "Enunciado da questão" },
                        options: { 
                          type: "array", 
                          items: { type: "string" },
                          description: "4 alternativas (A, B, C, D)"
                        },
                        correctAnswer: { type: "number", description: "Índice da resposta correta (0-3)" },
                        explanation: { type: "string", description: "Explicação da resposta correta" }
                      },
                      required: ["question", "options", "correctAnswer", "explanation"]
                    }
                  }
                },
                required: ["questions"]
              }
            }
          }
        ],
        tool_choice: { type: "function", function: { name: "create_questions" } }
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

    const questions = JSON.parse(toolCall.function.arguments).questions;

    return new Response(
      JSON.stringify({ questions }),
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
