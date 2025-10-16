import { useNavigate, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, ChevronRight, Sparkles, ArrowLeft } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const FlashcardsTemas = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const area = searchParams.get("area");

  const { data: temas, isLoading } = useQuery({
    queryKey: ["flashcards-temas", area],
    queryFn: async () => {
      if (!area) return [];

      const { data, error } = await supabase.rpc("get_flashcard_temas", {
        p_area: area,
      });

      if (error) throw error;

      return data.map((row) => ({
        tema: row.tema,
        count: Number(row.count),
      }));
    },
    enabled: !!area,
  });

  if (!area) {
    navigate("/flashcards");
    return null;
  }

  return (
    <div className="px-3 py-4 max-w-4xl mx-auto pb-24">
      <Button
        variant="ghost"
        onClick={() => navigate("/flashcards")}
        className="mb-4 -ml-2"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Voltar
      </Button>

      <div className="mb-6">
        <h1 className="text-xl md:text-2xl font-bold mb-1">{area}</h1>
        <p className="text-sm text-muted-foreground">
          Escolha um tema específico ou estude todos
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-20 w-full rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {/* Estudar Todos os Temas */}
          <Card
            className="cursor-pointer hover:scale-[1.02] transition-all bg-gradient-to-r from-accent to-accent/80 border-0 group"
            onClick={() =>
              navigate(`/flashcards/estudar?area=${encodeURIComponent(area)}`)
            }
          >
            <CardContent className="p-5 flex items-center gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/20">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-base text-white mb-1">
                  Estudar Todos os Temas
                </h3>
                <p className="text-sm text-white/80">
                  {temas?.reduce((sum, t) => sum + t.count, 0) || 0} flashcards no total
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform" />
            </CardContent>
          </Card>

          {/* Temas Individuais */}
          {temas?.map((item) => (
            <Card
              key={item.tema}
              className="cursor-pointer hover:scale-[1.02] transition-all border-accent/20 hover:border-accent/50 bg-card group"
              onClick={() =>
                navigate(
                  `/flashcards/estudar?area=${encodeURIComponent(area)}&tema=${encodeURIComponent(
                    item.tema
                  )}`
                )
              }
            >
              <CardContent className="p-5 flex items-center gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-accent/20">
                  <BookOpen className="w-6 h-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-base text-foreground mb-1">
                    {item.tema}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {item.count} flashcard{item.count !== 1 ? "s" : ""}
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-accent group-hover:translate-x-1 transition-transform" />
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default FlashcardsTemas;
