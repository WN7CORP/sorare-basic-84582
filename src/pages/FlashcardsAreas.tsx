import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, ChevronRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const FlashcardsAreas = () => {
  const navigate = useNavigate();

  const { data: areas, isLoading } = useQuery({
    queryKey: ["flashcards-areas"],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("get_flashcard_areas");

      if (error) throw error;

      return data.map((row) => ({
        area: row.area,
        count: Number(row.count),
      }));
    },
  });

  const gradients = [
    "from-[hsl(260,60%,45%)] to-[hsl(240,65%,40%)]",
    "from-[hsl(0,60%,40%)] to-[hsl(340,65%,38%)]",
    "from-[hsl(160,55%,35%)] to-[hsl(150,60%,32%)]",
    "from-[hsl(320,60%,42%)] to-[hsl(280,65%,45%)]",
    "from-[hsl(30,70%,45%)] to-[hsl(20,75%,40%)]",
    "from-[hsl(200,60%,40%)] to-[hsl(220,65%,42%)]",
  ];

  return (
    <div className="min-h-screen bg-[hsl(222,47%,11%)] px-3 py-4 pb-24">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white mb-1">Flashcards</h1>
          <p className="text-sm text-white/60">
            Escolha uma área do direito para estudar
          </p>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-24 w-full rounded-xl bg-white/5" />
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {areas?.map((item, index) => (
              <Card
                key={item.area}
                className={`cursor-pointer hover:scale-[1.02] transition-all bg-gradient-to-r ${
                  gradients[index % gradients.length]
                } border-0 group shadow-lg`}
                onClick={() =>
                  navigate(`/flashcards/temas?area=${encodeURIComponent(item.area)}`)
                }
              >
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-white/20 backdrop-blur-sm">
                    <Sparkles className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg text-white mb-1">
                      {item.area}
                    </h3>
                    <p className="text-sm text-white/70">
                      {item.count} flashcard{item.count !== 1 ? "s" : ""} disponíve{item.count !== 1 ? "is" : "l"}
                    </p>
                  </div>
                  <ChevronRight className="w-6 h-6 text-white group-hover:translate-x-1 transition-transform" />
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FlashcardsAreas;
