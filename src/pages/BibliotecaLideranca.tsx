import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { LivroCard } from "@/components/LivroCard";
import { BibliotecaIntro } from "@/components/BibliotecaIntro";
import { useState } from "react";

interface BibliotecaItem {
  id: number;
  area: string | null;
  livro: string | null;
  autor: string | null;
  link: string | null;
  imagem: string | null;
  sobre: string | null;
  beneficios: string | null;
  download: string | null;
  "Capa-area": string | null;
}

const BibliotecaLideranca = () => {
  const navigate = useNavigate();
  const [mostrarIntro, setMostrarIntro] = useState(true);

  const { data: capa } = useQuery({
    queryKey: ["capa-biblioteca-lideranca"],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from("CAPA-BIBILIOTECA")
        .select("*")
        .eq("Biblioteca", "Biblioteca de Liderança")
        .single();

      if (error) throw error;
      return data;
    },
  });

  const { data: items, isLoading } = useQuery({
    queryKey: ["biblioteca-lideranca"],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from("BIBLIOTECA-LIDERANÇA")
        .select("*")
        .order("id");

      if (error) throw error;
      return data as BibliotecaItem[];
    },
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Loader2 className="w-8 h-8 animate-spin text-accent" />
      </div>
    );
  }

  if (mostrarIntro) {
    return (
      <BibliotecaIntro
        titulo="Biblioteca de Liderança"
        sobre="Transforme-se em um líder efetivo com obras que abordam os fundamentos da liderança moderna. Esta biblioteca oferece livros sobre gestão de equipes, tomada de decisão, inteligência emocional e desenvolvimento de habilidades de liderança. Perfeito para advogados que aspiram a posições de gestão em escritórios, departamentos jurídicos ou que desejam aprimorar suas capacidades de liderança em suas carreiras."
        capaUrl={capa?.capa || null}
        onAcessar={() => setMostrarIntro(false)}
      />
    );
  }

  return (
    <div className="px-3 py-4 max-w-4xl mx-auto pb-20 animate-fade-in">
      <Button
        variant="ghost"
        onClick={() => setMostrarIntro(true)}
        className="mb-4"
      >
        ← Voltar
      </Button>

      <div className="mb-6">
        <h1 className="text-xl md:text-2xl font-bold mb-1">Biblioteca de Liderança</h1>
        <p className="text-sm text-muted-foreground">
          {items?.length} {items?.length === 1 ? "livro disponível" : "livros disponíveis"}
        </p>
      </div>

      <div className="space-y-4">
        {items?.map((item) => (
          <LivroCard
            key={item.id}
            titulo={item.livro || "Sem título"}
            autor={item.autor || undefined}
            capaUrl={item.imagem}
            sobre={item.sobre}
            onClick={() => navigate(`/biblioteca-lideranca/${item.id}`)}
          />
        ))}
      </div>
    </div>
  );
};

export default BibliotecaLideranca;
