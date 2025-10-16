import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface RequestBody {
  nome: string;
  email: string;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { nome, email }: RequestBody = await req.json();

    // Validação básica
    if (!nome || !email) {
      throw new Error("Nome e e-mail são obrigatórios");
    }

    if (nome.length < 2 || nome.length > 100) {
      throw new Error("Nome inválido");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error("E-mail inválido");
    }

    // Obter data e hora atual no formato brasileiro
    const now = new Date();
    const dataHora = new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(now);

    const GOOGLE_SHEETS_API_KEY = Deno.env.get('GOOGLE_SHEETS_API_KEY');
    if (!GOOGLE_SHEETS_API_KEY) {
      throw new Error("Google Sheets API key não configurada");
    }

    const SPREADSHEET_ID = '15MTyQL3T9j8dZEMXD6jKlYXrQQZq2eRAErxaW34B2jA';
    const RANGE = 'Sheet1!A:C'; // Ajuste o nome da aba se necessário

    // Adicionar nova linha no Google Sheets
    const appendUrl = `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values/${RANGE}:append?valueInputOption=RAW&key=${GOOGLE_SHEETS_API_KEY}`;
    
    const sheetsResponse = await fetch(appendUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        values: [[nome, email, dataHora]],
      }),
    });

    if (!sheetsResponse.ok) {
      const errorText = await sheetsResponse.text();
      console.error('Erro do Google Sheets:', errorText);
      throw new Error(`Erro ao salvar no Google Sheets: ${sheetsResponse.status}`);
    }

    const result = await sheetsResponse.json();
    console.log('Sucesso ao salvar no Google Sheets:', result);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Dados salvos com sucesso',
        data: { nome, email, dataHora }
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );
  } catch (error) {
    console.error('Erro na função salvar-acesso-desktop:', error);
    
    const errorMessage = error instanceof Error ? error.message : 'Erro ao processar solicitação';
    
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: errorMessage
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      }
    );
  }
});
