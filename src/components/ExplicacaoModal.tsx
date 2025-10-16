import { useState } from "react";
import { ArrowLeft, Download, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Components } from "react-markdown";
import { DotLottiePlayer } from "@dotlottie/react-player";

interface ExplicacaoModalProps {
  isOpen: boolean;
  onClose: () => void;
  artigo: string;
  numeroArtigo: string;
  tipo: "explicacao" | "exemplo";
  nivel?: "tecnico" | "simples";
}

const ExplicacaoModal = ({
  isOpen,
  onClose,
  artigo,
  numeroArtigo,
  tipo,
  nivel = "tecnico"
}: ExplicacaoModalProps) => {
  const [conteudo, setConteudo] = useState("");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [progressMessage, setProgressMessage] = useState("Iniciando...");
  const [showLevelSelection, setShowLevelSelection] = useState(true);
  const [exportingPDF, setExportingPDF] = useState(false);
  const { toast } = useToast();

  const gerarConteudo = async (nivelSelecionado: "tecnico" | "simples") => {
    setShowLevelSelection(false);
    setLoading(true);
    setProgress(0);
    setProgressMessage("Iniciando...");
    setConteudo("");

    let progressInterval: number | undefined;
    let currentProgress = 0;

    const startProgressAnimation = () => {
      progressInterval = window.setInterval(() => {
        if (currentProgress < 85) {
          const increment = currentProgress < 30 ? 2 : currentProgress < 60 ? 4 : 3;
          currentProgress = Math.min(85, currentProgress + increment);
          setProgress(Math.round(currentProgress));

          if (currentProgress < 20) {
            setProgressMessage("Iniciando...");
          } else if (currentProgress < 45) {
            setProgressMessage("Analisando artigo...");
          } else if (currentProgress < 70) {
            setProgressMessage("Processando informações...");
          } else {
            setProgressMessage("🎉 Quase pronto!");
          }
        }
      }, 400);
    };

    try {
      startProgressAnimation();
      
      const response = await fetch(`https://izspjvegxdfgkgibpyst.supabase.co/functions/v1/gerar-explicacao`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml6c3BqdmVneGRmZ2tnaWJweXN0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDUxNDA2MTQsImV4cCI6MjA2MDcxNjYxNH0.LwTMbDH-S0mBoiIxfrSH2BpUMA7r4upOWWAb5a_If0Y`
        },
        body: JSON.stringify({
          artigo: `Art. ${numeroArtigo}\n${artigo}`,
          tipo,
          nivel: nivelSelecionado
        })
      });

      if (!response.ok || !response.body) {
        throw new Error('Falha na requisição');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulatedContent = "";
      let buffer = "";
      let hasStartedReceiving = false;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        if (!hasStartedReceiving) {
          hasStartedReceiving = true;
          if (progressInterval) clearInterval(progressInterval);
          currentProgress = 90;
          setProgress(90);
        }

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') continue;

            try {
              const parsed = JSON.parse(data);
              const content = parsed.choices?.[0]?.delta?.content;
              if (content) {
                accumulatedContent += content;
                setConteudo(accumulatedContent);

                if (currentProgress < 95) {
                  currentProgress = Math.min(95, 90 + accumulatedContent.length / 100);
                  setProgress(Math.round(currentProgress));
                }
              }
            } catch (e) {
              console.error('Erro ao parsear chunk:', e);
            }
          }
        }
      }

      if (progressInterval) clearInterval(progressInterval);

      let finalProgress = 95;
      const finalInterval = window.setInterval(() => {
        finalProgress += 1;
        setProgress(finalProgress);
        if (finalProgress >= 100) {
          clearInterval(finalInterval);
        }
      }, 50);
    } catch (error) {
      console.error("Erro ao gerar conteúdo:", error);
      if (progressInterval) clearInterval(progressInterval);
      toast({
        title: "Erro",
        description: "Não foi possível gerar o conteúdo. Tente novamente.",
        variant: "destructive"
      });
    } finally {
      setTimeout(() => setLoading(false), 500);
    }
  };

  const handleClose = () => {
    setConteudo("");
    setProgress(0);
    setLoading(false);
    setShowLevelSelection(true);
    onClose();
  };

  const compartilharWhatsApp = () => {
    const textoLimpo = conteudo
      .replace(/#{1,6}\s/g, '')
      .replace(/\*\*(.+?)\*\*/g, '$1')
      .replace(/\*(.+?)\*/g, '$1')
      .replace(/`(.+?)`/g, '$1')
      .replace(/>\s/g, '')
      .replace(/---/g, '')
      .replace(/\[(.+?)\]\(.+?\)/g, '$1')
      .trim();
    
    const mensagem = `*${tipo === "explicacao" ? "Explicação" : "Exemplo Prático"} - Art. ${numeroArtigo}*\n\n${textoLimpo}`;
    const url = `https://wa.me/?text=${encodeURIComponent(mensagem)}`;
    window.open(url, '_blank');
  };

  const handleExportPDF = async () => {
    setExportingPDF(true);
    
    try {
      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
      
      const { data, error } = await supabase.functions.invoke('exportar-pdf-educacional', {
        body: {
          content: conteudo,
          filename: `${tipo === "explicacao" ? "explicacao" : "exemplo"}-art-${numeroArtigo}`,
          title: `${tipo === "explicacao" ? "Explicação" : "Exemplo Prático"} - Art. ${numeroArtigo}`,
          darkMode: true
        }
      });

      if (error) throw error;

      if (data?.pdfUrl) {
        if (isMobile) {
          window.open(data.pdfUrl, '_blank');
          toast({
            title: "PDF gerado!",
            description: "O link foi aberto em uma nova aba. Válido por 24 horas.",
          });
        } else {
          const link = document.createElement('a');
          link.href = data.pdfUrl;
          link.download = `${tipo === "explicacao" ? "explicacao" : "exemplo"}-art-${numeroArtigo}.pdf`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          
          toast({
            title: "PDF baixado com sucesso!",
            description: "O arquivo foi salvo no seu dispositivo.",
          });
        }
      }
    } catch (error) {
      console.error('Erro ao exportar PDF:', error);
      toast({
        title: "Erro ao exportar PDF",
        description: "Tente novamente mais tarde.",
        variant: "destructive",
      });
    } finally {
      setExportingPDF(false);
    }
  };

  const customComponents: Components = {
    strong: ({ children }) => {
      const text = String(children);
      const isArticleNumber = /^Art\.\s*\d+[°º]?$/i.test(text.trim());
      
      if (isArticleNumber) {
        return <strong className="text-accent font-bold">{children}</strong>;
      }
      return <strong className="text-foreground font-bold">{children}</strong>;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col">
      {/* Header */}
      <div className="border-b border-border bg-card/95 backdrop-blur-lg px-3 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            className="shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-sm font-bold">
              {tipo === "explicacao" ? "Explicação" : "Exemplo Prático"}
            </h1>
            <p className="text-xs text-muted-foreground">Art. {numeroArtigo}</p>
          </div>
        </div>
        
        {!loading && conteudo && (
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={compartilharWhatsApp}
              className="gap-2"
            >
              <Share2 className="w-4 h-4" />
              <span className="hidden sm:inline">Compartilhar</span>
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={handleExportPDF}
              disabled={exportingPDF}
              className="gap-2"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">
                {exportingPDF ? "Gerando..." : "Exportar PDF"}
              </span>
            </Button>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto p-4 pb-24">
          {showLevelSelection ? (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 py-8">
              <div className="text-center space-y-1 mb-2">
                <h3 className="text-lg font-bold text-foreground">
                  Escolha o nível de explicação
                </h3>
                <p className="text-xs text-muted-foreground">
                  Selecione como deseja que o conteúdo seja apresentado
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 w-full max-w-lg">
                <button
                  onClick={() => gerarConteudo("tecnico")}
                  className="flex-1 p-4 rounded-lg border border-border/50 hover:border-primary hover:bg-primary/5 transition-all duration-200 group"
                >
                  <div className="text-center space-y-1.5">
                    <div className="text-2xl mb-1">🎓</div>
                    <h4 className="font-bold text-base text-foreground group-hover:text-primary transition-colors">
                      Técnico
                    </h4>
                    <p className="text-xs text-muted-foreground leading-tight">
                      Explicação aprofundada com termos jurídicos e referências legais
                    </p>
                  </div>
                </button>

                <button
                  onClick={() => gerarConteudo("simples")}
                  className="flex-1 p-4 rounded-lg border border-border/50 hover:border-primary hover:bg-primary/5 transition-all duration-200 group"
                >
                  <div className="text-center space-y-1.5">
                    <div className="text-2xl mb-1">💡</div>
                    <h4 className="font-bold text-base text-foreground group-hover:text-primary transition-colors">
                      Super Fácil
                    </h4>
                    <p className="text-xs text-muted-foreground leading-tight">
                      Linguagem simples e exemplos do dia a dia para fácil compreensão
                    </p>
                  </div>
                </button>
              </div>
            </div>
          ) : loading ? (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
              <DotLottiePlayer
                src="https://lottie.host/542f6e8e-cbf1-4d80-ad7a-ed9584c815c6/yfYXOPUtbr.lottie"
                autoplay
                loop
                style={{ width: 280, height: 280 }}
              />
              <div className="text-center space-y-2">
                <p className="text-base font-semibold text-foreground">
                  {tipo === "explicacao" ? "Gerando explicação..." : "Gerando exemplo prático..."}
                </p>
                <div className="w-64 mx-auto">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs text-foreground/70">{progressMessage}</span>
                    <span className="text-xs font-bold text-primary">{progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-secondary/50 rounded-full overflow-hidden border border-border/30">
                    <div 
                      className="h-full bg-gradient-to-r from-primary to-primary/80 rounded-full transition-all duration-500 ease-out" 
                      style={{ width: `${progress}%` }} 
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="animate-fade-in prose prose-invert max-w-none 
              prose-p:my-5 prose-p:leading-relaxed prose-p:text-base prose-p:text-foreground
              prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-foreground
              prose-h1:text-3xl prose-h1:text-primary prose-h1:mt-0 prose-h1:mb-8 prose-h1:pb-6 prose-h1:border-b-2 prose-h1:border-primary/40
              prose-h2:text-2xl prose-h2:text-primary prose-h2:mt-12 prose-h2:mb-6 prose-h2:pt-3
              prose-h3:text-lg prose-h3:text-primary/90 prose-h3:mt-8 prose-h3:mb-4 
              prose-ul:my-5 prose-ul:space-y-2 prose-ul:text-base prose-ul:text-foreground
              prose-ol:my-5 prose-ol:space-y-2 prose-ol:text-base prose-ol:text-foreground
              prose-li:my-2 prose-li:leading-relaxed prose-li:text-base prose-li:text-foreground
              prose-strong:text-foreground prose-strong:font-bold
              prose-code:bg-secondary/60 prose-code:px-2 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:text-primary
              prose-pre:bg-secondary/50 prose-pre:p-4 prose-pre:my-6 prose-pre:rounded-lg prose-pre:border prose-pre:border-border/30
              prose-blockquote:border-l-primary prose-blockquote:border-l-4 prose-blockquote:pl-6 prose-blockquote:my-8 prose-blockquote:italic prose-blockquote:py-5 prose-blockquote:text-foreground/90 prose-blockquote:text-base prose-blockquote:bg-secondary/30 prose-blockquote:rounded-r-lg
              prose-hr:border-border/40 prose-hr:my-10
              prose-a:text-primary prose-a:underline prose-a:decoration-primary/30 hover:prose-a:decoration-primary"
            >
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={customComponents}>
                {conteudo}
              </ReactMarkdown>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExplicacaoModal;
