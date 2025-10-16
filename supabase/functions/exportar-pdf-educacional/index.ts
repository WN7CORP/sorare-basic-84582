import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { content, filename, title, darkMode = false } = await req.json();

    if (!content || !filename || !title) {
      return new Response(
        JSON.stringify({ error: 'Campos obrigatórios: content, filename, title' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Importar jsPDF dinamicamente
    const { jsPDF } = await import('https://cdn.skypack.dev/jspdf@2.5.1');
    
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    
    // MARGENS ABNT: Superior 3cm, Inferior 2cm, Esquerda 3cm, Direita 2cm
    const marginTop = 30;
    const marginBottom = 20;
    const marginLeft = 30;
    const marginRight = 20;
    const maxWidth = pageWidth - marginLeft - marginRight;
    let y = marginTop;

    // Aplicar fundo escuro se darkMode estiver ativado
    if (darkMode) {
      doc.setFillColor(15, 15, 15); // Cor de fundo escuro (#0f0f0f)
      doc.rect(0, 0, pageWidth, pageHeight, 'F');
    }

    // CABEÇALHO ABNT (Título centralizado em 14pt, negrito)
    doc.setFontSize(14);
    doc.setFont("times", "bold");
    if (darkMode) doc.setTextColor(255, 255, 255); // Texto branco no modo escuro
    const titleLines = doc.splitTextToSize(title, maxWidth);
    titleLines.forEach((line: string) => {
      doc.text(line, pageWidth / 2, y, { align: 'center' });
      y += 7;
    });
    y += 10;

    // Data (10pt, normal)
    doc.setFontSize(10);
    doc.setFont("times", "normal");
    if (darkMode) doc.setTextColor(200, 200, 200); // Texto cinza claro
    const date = new Date().toLocaleDateString('pt-BR');
    doc.text(`Gerado em: ${date}`, pageWidth / 2, y, { align: 'center' });
    y += 20;

    // Função auxiliar para verificar e adicionar nova página
    const checkAndAddPage = (requiredSpace: number) => {
      if (y + requiredSpace > pageHeight - marginBottom) {
        doc.addPage();
        if (darkMode) {
          doc.setFillColor(15, 15, 15);
          doc.rect(0, 0, pageWidth, pageHeight, 'F');
          doc.setTextColor(255, 255, 255);
        }
        y = marginTop;
        return true;
      }
      return false;
    };

    // Processar conteúdo markdown
    const lines = content.split('\n');
    
    for (const line of lines) {
      // Processar formatação com fontes e tamanhos ABNT
      if (line.startsWith('# ')) {
        checkAndAddPage(20);
        doc.setFontSize(14);
        doc.setFont("times", "bold");
        if (darkMode) doc.setTextColor(255, 255, 255);
        const text = line.replace('# ', '').replace(/[📄🎯📋⚖️🔍📌💼💡🏛️⚡🎓🌟📋📍📊✅]/g, '').trim();
        const splitText = doc.splitTextToSize(text, maxWidth);
        
        splitText.forEach((textLine: string, index: number) => {
          if (index > 0) checkAndAddPage(10);
          doc.text(textLine, marginLeft, y);
          y += 7;
        });
        y += 8;
      } else if (line.startsWith('## ')) {
        checkAndAddPage(18);
        doc.setFontSize(12);
        doc.setFont("times", "bold");
        if (darkMode) doc.setTextColor(240, 240, 240);
        const text = line.replace('## ', '').replace(/[📄🎯📋⚖️🔍📌💼💡🏛️⚡🎓🌟📋📍📊✅]/g, '').trim();
        const splitText = doc.splitTextToSize(text, maxWidth);
        
        splitText.forEach((textLine: string, index: number) => {
          if (index > 0) checkAndAddPage(8);
          doc.text(textLine, marginLeft, y);
          y += 6;
        });
        y += 6;
      } else if (line.startsWith('### ')) {
        checkAndAddPage(16);
        doc.setFontSize(12);
        doc.setFont("times", "bold");
        if (darkMode) doc.setTextColor(230, 230, 230);
        const text = line.replace('### ', '').replace(/[📄🎯📋⚖️🔍📌💼💡🏛️⚡🎓🌟📋📍📊✅]/g, '').trim();
        const splitText = doc.splitTextToSize(text, maxWidth);
        
        splitText.forEach((textLine: string, index: number) => {
          if (index > 0) checkAndAddPage(8);
          doc.text(textLine, marginLeft, y);
          y += 6;
        });
        y += 5;
      } else if (line.startsWith('- ') || line.startsWith('* ')) {
        checkAndAddPage(12);
        doc.setFontSize(12);
        doc.setFont("times", "normal");
        if (darkMode) doc.setTextColor(200, 200, 200);
        const text = line.replace(/^[*-] /, '• ');
        const splitText = doc.splitTextToSize(text, maxWidth - 10);
        
        splitText.forEach((textLine: string, index: number) => {
          if (index > 0) checkAndAddPage(8);
          doc.text(textLine, marginLeft + 10, y);
          y += 6;
        });
        y += 3;
      } else if (line.startsWith('>')) {
        checkAndAddPage(14);
        doc.setFontSize(12);
        doc.setFont("times", "italic");
        if (darkMode) doc.setTextColor(180, 180, 180);
        const text = line.replace(/^>\s*\*?/, '').replace(/\*$/g, '').replace(/[📄🎯📋⚖️🔍📌💼💡🏛️⚡🎓🌟📋📍📊✅]/g, '').trim();
        const splitText = doc.splitTextToSize(text, maxWidth - 20);
        
        splitText.forEach((textLine: string, index: number) => {
          if (index > 0) checkAndAddPage(8);
          doc.text(textLine, marginLeft + 10, y);
          y += 6;
        });
        y += 4;
      } else if (line.startsWith('---')) {
        y += 8;
      } else if (line.trim() === '') {
        y += 6;
      } else if (line.trim().length > 0) {
        checkAndAddPage(12);
        doc.setFontSize(12);
        doc.setFont("times", "normal");
        if (darkMode) doc.setTextColor(200, 200, 200);
        
        // Remover emojis e processar negrito **texto**
        let processedLine = line.replace(/[📄🎯📋⚖️🔍📌💼💡🏛️⚡🎓🌟📋📍📊✅⚠️]/g, '').trim();
        
        // Processar negrito com quebra de linha adequada
        const boldRegex = /\*\*(.*?)\*\*/g;
        const parts: { text: string; bold: boolean }[] = [];
        let lastIndex = 0;
        let match;

        while ((match = boldRegex.exec(processedLine)) !== null) {
          if (match.index > lastIndex) {
            parts.push({ text: processedLine.substring(lastIndex, match.index), bold: false });
          }
          parts.push({ text: match[1], bold: true });
          lastIndex = match.index + match[0].length;
        }
        
        if (lastIndex < processedLine.length) {
          parts.push({ text: processedLine.substring(lastIndex), bold: false });
        }

        // Se tem partes com negrito, renderizar inline
        if (parts.length > 1) {
          let currentLine = "";
          let currentX = marginLeft;
          
          for (const part of parts) {
            const words = part.text.split(' ');
            
            for (let i = 0; i < words.length; i++) {
              const word = words[i] + (i < words.length - 1 ? ' ' : '');
              doc.setFont("times", part.bold ? "bold" : "normal");
              if (darkMode) doc.setTextColor(part.bold ? 255 : 200, part.bold ? 255 : 200, part.bold ? 255 : 200);
              
              const wordWidth = doc.getTextWidth(word);
              
              // Verificar se a palavra cabe na linha atual
              if (currentX + wordWidth > pageWidth - marginRight) {
                y += 7;
                checkAndAddPage(10);
                currentX = marginLeft;
              }
              
              doc.text(word, currentX, y);
              currentX += wordWidth;
            }
          }
          y += 7;
        } else {
          // Texto normal sem negrito
          const splitText = doc.splitTextToSize(processedLine, maxWidth);
          splitText.forEach((textLine: string, index: number) => {
            if (index > 0) {
              y += 7;
              checkAndAddPage(10);
            }
            doc.text(textLine, marginLeft, y);
          });
          y += 7;
        }
      }
    }

    // Rodapé ABNT - Numeração a partir da 2ª página, 10pt
    const totalPages = doc.getNumberOfPages();
    for (let i = 2; i <= totalPages; i++) {
      doc.setPage(i);
      doc.setFontSize(10);
      doc.setFont("times", "normal");
      if (darkMode) doc.setTextColor(150, 150, 150);
      doc.text(
        `${i}`,
        pageWidth - marginRight,
        pageHeight - 15,
        { align: 'right' }
      );
    }

    // Gerar PDF como array buffer
    const pdfArrayBuffer = doc.output('arraybuffer');
    const pdfUint8Array = new Uint8Array(pdfArrayBuffer);

    // Criar cliente Supabase
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Nome do arquivo único
    const uniqueFilename = `${filename}-${Date.now()}.pdf`;

    // Upload para Storage
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('pdfs-educacionais')
      .upload(uniqueFilename, pdfUint8Array, {
        contentType: 'application/pdf',
        cacheControl: '3600',
        upsert: false,
      });

    if (uploadError) {
      console.error('Erro ao fazer upload:', uploadError);
      throw uploadError;
    }

    // Gerar URL pública assinada (válida por 24 horas)
    const { data: signedUrlData } = await supabase.storage
      .from('pdfs-educacionais')
      .createSignedUrl(uniqueFilename, 86400); // 24 horas

    if (!signedUrlData) {
      throw new Error('Não foi possível gerar URL do PDF');
    }

    return new Response(
      JSON.stringify({ 
        pdfUrl: signedUrlData.signedUrl,
        message: 'PDF gerado com sucesso. Link válido por 24 horas.'
      }),
      { 
        status: 200, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error) {
    console.error('Erro ao gerar PDF:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Erro desconhecido' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
