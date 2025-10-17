import { useNavigate, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  BookOpen, 
  Scale, 
  Briefcase, 
  Landmark, 
  FileText, 
  Shield,
  ArrowLeft,
  Sparkles 
} from "lucide-react";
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

  const temaIcons = [Scale, Briefcase, Landmark, FileText, Shield, BookOpen];
  const temaGradients = [
    "from-[hsl(200,60%,40%)] to-[hsl(220,65%,42%)]",
    "from-[hsl(0,60%,40%)] to-[hsl(340,65%,38%)]",
    "from-[hsl(160,55%,35%)] to-[hsl(150,60%,32%)]",
    "from-[hsl(30,70%,45%)] to-[hsl(20,75%,40%)]",
    "from-[hsl(260,60%,45%)] to-[hsl(240,65%,40%)]",
    "from-[hsl(320,60%,42%)] to-[hsl(280,65%,45%)]",
  ];

  if (!area) {
    navigate("/flashcards");
    return null;
  }

  return (
    <div className="min-h-screen bg-[hsl(222,47%,11%)] px-3 py-4 pb-24">
      <div className="max-w-4xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate("/flashcards")}
          className="mb-4 -ml-2 text-white hover:bg-white/10"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar
        </Button>

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white mb-1">{area}</h1>
          <p className="text-sm text-white/60">
            Escolha um tema específico para estudar
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-40 w-full rounded-2xl bg-white/5" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {temas?.map((item, index) => {
              const Icon = temaIcons[index % temaIcons.length];
              const gradient = temaGradients[index % temaGradients.length];
              
              return (
                <Card
                  key={item.tema}
                  className={`cursor-pointer hover:scale-[1.02] transition-all bg-gradient-to-br ${gradient} border-0 group shadow-lg`}
                  onClick={() =>
                    navigate(
                      `/flashcards/estudar?area=${encodeURIComponent(area)}&tema=${encodeURIComponent(
                        item.tema
                      )}`
                    )
                  }
                >
                  <CardContent className="p-6 flex flex-col items-center text-center h-44 justify-center">
                    <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-white/20 backdrop-blur-sm mb-4">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="font-semibold text-base text-white mb-2 line-clamp-2">
                      {item.tema}
                    </h3>
                    <p className="text-sm text-white/70">
                      {item.count} questõe{item.count !== 1 ? "s" : ""}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default FlashcardsTemas;
