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
        <div className="grid grid-cols-2 gap-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-32 w-full rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {temas?.map((item, index) => {
            const Icon = temaIcons[index % temaIcons.length];
            const gradient = temaGradients[index % temaGradients.length];
            
            return (
              <Card
                key={item.tema}
                className={`cursor-pointer hover:scale-[1.02] transition-all bg-gradient-to-br ${gradient} border-0 group`}
                onClick={() =>
                  navigate(
                    `/flashcards/estudar?area=${encodeURIComponent(area)}&tema=${encodeURIComponent(
                      item.tema
                    )}`
                  )
                }
              >
                <CardContent className="p-4 flex flex-col items-center text-center h-32 justify-center">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/20 mb-3">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-sm text-white mb-1 line-clamp-2">
                    {item.tema}
                  </h3>
                  <p className="text-xs text-white/70">
                    {item.count} flashcard{item.count !== 1 ? "s" : ""}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default FlashcardsTemas;
