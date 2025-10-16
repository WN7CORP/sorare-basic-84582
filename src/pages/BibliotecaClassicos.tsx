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

const BibliotecaClassicos = () => {
  const navigate = useNavigate();
  const [mostrarIntro, setMostrarIntro] = useState(true);

  const { data: capa } = useQuery({
    queryKey: ["capa-biblioteca-classicos"],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from("CAPA-BIBILIOTECA")
        .select("*")
        .eq("Biblioteca", "Biblioteca Clássicos")
        .single();

      if (error) throw error;
      return data;
    },
  });

  const { data: items, isLoading } = useQuery({
    queryKey: ["biblioteca-classicos"],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from("BIBLIOTECA-CLASSICOS")
        .select("*")
        .order("id");

      if (error) throw error;
      return data as any as BibliotecaItem[];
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
        titulo="Biblioteca Clássicos"
        sobre="Explore uma coleção cuidadosamente selecionada de obras clássicas da literatura jurídica e filosófica. Esta biblioteca reúne livros fundamentais que moldaram o pensamento jurídico ao longo da história, desde clássicos atemporais até obras essenciais para compreensão do Direito moderno. Cada obra foi escolhida por sua relevância e impacto na formação de profissionais do Direito."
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
        <h1 className="text-xl md:text-2xl font-bold mb-1">Biblioteca Clássicos</h1>
        <p className="text-sm text-muted-foreground">
          {items?.length} {items?.length === 1 ? "livro disponível" : "livros disponíveis"}
        </p>
      </div>

      <div className="space-y-4">
        {items?.map((livro) => (
          <LivroCard
            key={livro.id}
            titulo={livro.livro || "Sem título"}
            autor={livro.autor || undefined}
            capaUrl={livro.imagem}
            sobre={livro.sobre}
            onClick={() => navigate(`/biblioteca-classicos/${livro.id}`)}
          />
        ))}
      </div>
    </div>
  );
};

export default BibliotecaClassicos;
