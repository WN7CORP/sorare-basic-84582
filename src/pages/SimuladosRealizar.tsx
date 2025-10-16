import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { ChevronLeft, ChevronRight, Clock, Flag, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface Questao {
  id: number;
  area: string;
  enunciado: string;
  alternativaA: string;
  alternativaB: string;
  alternativaC: string;
  alternativaD: string;
  resposta: string;
  comentario: string;
  numeroQuestao: number;
}

const SimuladosRealizar = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const exame = searchParams.get("exame");
  const ano = searchParams.get("ano");
  const areas = searchParams.get("areas")?.split(",");
  const quantidade = parseInt(searchParams.get("quantidade") || "20");

  const [currentIndex, setCurrentIndex] = useState(0);
  const [respostas, setRespostas] = useState<{ [key: number]: string }>({});
  const [marcadas, setMarcadas] = useState<Set<number>>(new Set());
  const [showFinalizarDialog, setShowFinalizarDialog] = useState(false);
  const [tempoDecorrido, setTempoDecorrido] = useState(0);

  // Timer
  useEffect(() => {
    const interval = setInterval(() => {
      setTempoDecorrido((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const { data: questoes, isLoading } = useQuery({
    queryKey: ["simulado-questoes", exame, ano, areas, quantidade],
    queryFn: async () => {
      let query = supabase.from("SIMULADO-OAB" as any).select("*");

      if (exame && ano) {
        query = query.eq("Exame", exame).eq("Ano", parseInt(ano));
      } else if (areas && areas.length > 0) {
        query = query.in("area", areas).limit(quantidade);
      }

      const { data, error } = await query as any;
      if (error) throw error;

      return data
        .map((q) => ({
          id: q.id,
          area: q.area || "N/A",
          enunciado: q["Enunciado"] || "",
          alternativaA: q["Alternativa A"] || "",
          alternativaB: q["Alternativa B"] || "",
          alternativaC: q["Alternativa C"] || "",
          alternativaD: q["Alternativa D"] || "",
          resposta: q.resposta || "",
          comentario: q.comentario || "",
          numeroQuestao: q["Número da questão"] || 0,
        }))
        .filter((q) => q.enunciado && q.alternativaA);
    },
  });

  const handleResposta = (alternativa: string) => {
    if (!questoes) return;
    setRespostas({ ...respostas, [currentIndex]: alternativa });
  };

  const handleMarcar = () => {
    const newMarcadas = new Set(marcadas);
    if (marcadas.has(currentIndex)) {
      newMarcadas.delete(currentIndex);
    } else {
      newMarcadas.add(currentIndex);
    }
    setMarcadas(newMarcadas);
  };

  const handleFinalizar = () => {
    if (!questoes) return;

    const resultado = {
      questoes,
      respostas,
      tempoDecorrido,
      exame,
      ano,
      areas,
    };

    navigate("/simulados/resultado", { state: resultado });
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-accent mb-4" />
        <p className="text-muted-foreground">Carregando questões...</p>
      </div>
    );
  }

  if (!questoes || questoes.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-muted-foreground mb-4">
          Nenhuma questão encontrada para este simulado.
        </p>
        <Button onClick={() => navigate("/simulados")}>Voltar</Button>
      </div>
    );
  }

  const questaoAtual = questoes[currentIndex];
  const progresso = ((currentIndex + 1) / questoes.length) * 100;
  const alternativas = [
    { letra: "A", texto: questaoAtual.alternativaA },
    { letra: "B", texto: questaoAtual.alternativaB },
    { letra: "C", texto: questaoAtual.alternativaC },
    { letra: "D", texto: questaoAtual.alternativaD },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header Fixo */}
      <div className="sticky top-0 z-10 bg-card border-b border-border px-3 py-4">
        <div className="max-w-4xl mx-auto space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <span className="font-mono">{formatTime(tempoDecorrido)}</span>
            </div>
            <div className="text-sm font-medium">
              Questão {currentIndex + 1} de {questoes.length}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFinalizarDialog(true)}
            >
              Finalizar
            </Button>
          </div>
          <Progress value={progresso} className="h-2" />
        </div>
      </div>

      {/* Questão */}
      <div className="px-3 py-6 max-w-4xl mx-auto">
        <Card className="p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="px-3 py-1 bg-accent/20 text-accent text-xs font-semibold rounded-full">
              {questaoAtual.area}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleMarcar}
              className={cn(
                "ml-auto",
                marcadas.has(currentIndex) && "text-accent"
              )}
            >
              <Flag
                className={cn(
                  "w-4 h-4",
                  marcadas.has(currentIndex) && "fill-current"
                )}
              />
            </Button>
          </div>

          <p className="text-base leading-relaxed mb-6 font-medium">
            {questaoAtual.enunciado}
          </p>

          <div className="space-y-3">
            {alternativas.map((alt) => {
              const isSelected = respostas[currentIndex] === alt.letra;
              return (
                <button
                  key={alt.letra}
                  onClick={() => handleResposta(alt.letra)}
                  className={cn(
                    "w-full text-left p-4 rounded-lg border-2 transition-all",
                    "hover:border-accent hover:bg-accent/5",
                    isSelected
                      ? "border-accent bg-accent/10"
                      : "border-border"
                  )}
                >
                  <div className="flex items-start gap-3">
                    <span className="font-bold text-muted-foreground shrink-0">
                      {alt.letra}.
                    </span>
                    <span className={cn(isSelected && "font-medium")}>
                      {alt.texto}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Mini-mapa de Questões */}
        <Card className="p-4 mb-6">
          <h3 className="text-sm font-semibold mb-3">Navegação Rápida</h3>
          <div className="flex flex-wrap gap-2">
            {questoes.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={cn(
                  "w-10 h-10 rounded-lg text-sm font-medium transition-all",
                  currentIndex === index &&
                    "ring-2 ring-accent ring-offset-2 ring-offset-background",
                  respostas[index]
                    ? "bg-accent text-accent-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80",
                  marcadas.has(index) && "relative"
                )}
              >
                {index + 1}
                {marcadas.has(index) && (
                  <Flag className="w-3 h-3 absolute -top-1 -right-1 fill-destructive text-destructive" />
                )}
              </button>
            ))}
          </div>
        </Card>

        {/* Navegação */}
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
            disabled={currentIndex === 0}
            className="flex-1"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Anterior
          </Button>
          <Button
            onClick={() =>
              setCurrentIndex((prev) => Math.min(questoes.length - 1, prev + 1))
            }
            disabled={currentIndex === questoes.length - 1}
            className="flex-1"
          >
            Próxima
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>

      {/* Dialog de Finalização */}
      <AlertDialog open={showFinalizarDialog} onOpenChange={setShowFinalizarDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Finalizar Simulado?</AlertDialogTitle>
            <AlertDialogDescription>
              Você respondeu {Object.keys(respostas).length} de {questoes.length}{" "}
              questões. Deseja finalizar e ver o resultado?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Continuar</AlertDialogCancel>
            <AlertDialogAction onClick={handleFinalizar}>
              Finalizar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default SimuladosRealizar;
