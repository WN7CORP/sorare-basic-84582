import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Headphones, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { AudioAula } from "@/types/database.types";

const Audioaulas = () => {
  const navigate = useNavigate();

  const { data: areas, isLoading } = useQuery({
    queryKey: ["audioaulas-areas"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("AUDIO-AULA" as any)
        .select("area, imagem_miniatura")
        .order("area");

      if (error) throw error;

      const typedData = data as unknown as Pick<AudioAula, "area" | "imagem_miniatura">[];

      // Agrupar por área e pegar primeira imagem
      const areasMap = new Map();
      typedData?.forEach((item) => {
        if (!areasMap.has(item.area)) {
          areasMap.set(item.area, item.imagem_miniatura);
        }
      });

      return Array.from(areasMap.entries()).map(([area, imagem]) => ({
        area,
        imagem,
      }));
    },
  });

  const { data: temasCount } = useQuery({
    queryKey: ["audioaulas-temas-count"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("AUDIO-AULA" as any)
        .select("area, tema");

      if (error) throw error;

      const typedData = data as unknown as Pick<AudioAula, "area" | "tema">[];

      const temasMap = new Map();
      typedData?.forEach((item) => {
        const key = `${item.area}-${item.tema}`;
        temasMap.set(key, true);
      });

      const countByArea = new Map();
      Array.from(temasMap.keys()).forEach((key) => {
        const area = key.split("-")[0];
        countByArea.set(area, (countByArea.get(area) || 0) + 1);
      });

      return countByArea;
    },
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-accent"></div>
      </div>
    );
  }

  return (
    <div className="px-3 py-4 max-w-4xl mx-auto pb-20">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[hsl(var(--gradient-purple-start))] to-[hsl(var(--gradient-purple-end))] flex items-center justify-center">
            <Headphones className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Audioaulas</h1>
            <p className="text-sm text-muted-foreground">
              Aprenda ouvindo em qualquer lugar
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {areas?.map((item: any) => {
          const count = temasCount?.get(item.area) || 0;
          return (
            <Card
              key={item.area}
              className="cursor-pointer hover:scale-[1.02] transition-all bg-card border-border overflow-hidden group"
              onClick={() => navigate(`/audioaulas/${encodeURIComponent(item.area)}`)}
            >
              <div className="flex items-center gap-4 p-4">
                <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-secondary">
                  {item.imagem ? (
                    <img
                      src={item.imagem}
                      alt={item.area}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Headphones className="w-8 h-8 text-muted-foreground" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-base mb-1 truncate">
                    {item.area}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {count} {count === 1 ? "tema" : "temas"} disponíveis
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-accent group-hover:translate-x-1 transition-transform" />
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Audioaulas;
