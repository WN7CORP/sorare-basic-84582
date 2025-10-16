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

    // URL do Google Apps Script Web App
    // IMPORTANTE: Você precisa criar um Web App no Google Apps Script da sua planilha
    // Veja as instruções no console quando esta função for executada
    const GOOGLE_SCRIPT_URL = Deno.env.get('GOOGLE_SCRIPT_URL') || '';
    
    if (!GOOGLE_SCRIPT_URL) {
      console.error(`
========================================
CONFIGURAÇÃO NECESSÁRIA - Google Sheets
========================================

Para salvar dados no Google Sheets, você precisa criar um Google Apps Script Web App:

1. Abra sua planilha: https://docs.google.com/spreadsheets/d/15MTyQL3T9j8dZEMXD6jKlYXrQQZq2eRAErxaW34B2jA/edit

2. Clique em "Extensões" > "Apps Script"

3. Cole este código:

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);
  
  sheet.appendRow([data.nome, data.email, data.dataHora]);
  
  return ContentService.createTextOutput(JSON.stringify({
    success: true,
    message: "Dados salvos com sucesso"
  })).setMimeType(ContentService.MimeType.JSON);
}

4. Clique em "Implantar" > "Nova implantação"

5. Selecione "Aplicativo da Web"

6. Configure:
   - Executar como: Eu (seu email)
   - Quem tem acesso: Qualquer pessoa

7. Clique em "Implantar" e copie o URL

8. Adicione o secret GOOGLE_SCRIPT_URL com a URL copiada

========================================
      `);
      throw new Error("Configure GOOGLE_SCRIPT_URL primeiro. Veja as instruções no log.");
    }

    console.log('Enviando dados para Google Sheets:', { nome, email, dataHora });

    // Enviar dados para o Google Apps Script
    const sheetsResponse = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        nome,
        email,
        dataHora,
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
