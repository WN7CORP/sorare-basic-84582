import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Play, ArrowLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface Playlist {
  id: number;
  area: string;
  link: string;
  thumbnail?: string;
}

const VideoaulasPlaylists = () => {
  const navigate = useNavigate();
  const { area } = useParams<{ area: string }>();
  const { toast } = useToast();
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchPlaylists();
  }, [area]);

  const fetchPlaylists = async () => {
    try {
      const { data, error } = await supabase
        .from('VIDEO AULAS')
        .select('id, area, link')
        .eq('categoria', decodeURIComponent(area || ''));

      if (error) throw error;

      // Inicializar playlists sem thumbnails
      setPlaylists(data.map(p => ({ ...p, thumbnail: null })));
      setLoading(false);

      // Carregar thumbnails progressivamente (limitar a 4 primeiros para evitar quota)
      const playlistsToLoad = data.slice(0, 4);
      
      for (const playlist of playlistsToLoad) {
        try {
          // Delay entre requisições para evitar rate limit
          await new Promise(resolve => setTimeout(resolve, 500));
          
          const { data: videoData, error: functionError } = await supabase.functions.invoke(
            'buscar-videos-playlist',
            { body: { playlistLink: playlist.link } }
          );

          // Se der erro de quota, parar de tentar
          if (functionError) {
            console.warn('Erro ao buscar thumbnail (possível quota excedida)');
            break;
          }

          if (videoData?.videos?.[0]?.thumbnail) {
            setPlaylists(prev => 
              prev.map(p => 
                p.id === playlist.id 
                  ? { ...p, thumbnail: videoData.videos[0].thumbnail }
                  : p
              )
            );
          }
        } catch (err) {
          console.error('Erro ao carregar thumbnail:', err);
          break; // Parar de tentar se der erro
        }
      }
    } catch (error) {
      console.error('Erro ao buscar playlists:', error);
      toast({
        title: "Erro",
        description: "Não foi possível carregar as playlists",
        variant: "destructive"
      });
      setLoading(false);
    }
  };

  const filteredPlaylists = playlists.filter((playlist) =>
    playlist.area.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="px-3 py-4 max-w-4xl mx-auto">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/videoaulas')}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar
        </Button>
        <div className="mb-6">
          <h1 className="text-xl md:text-2xl font-bold mb-1">{decodeURIComponent(area || '')}</h1>
          <p className="text-sm text-muted-foreground">Carregando playlists...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="px-3 py-4 max-w-4xl mx-auto">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => navigate('/videoaulas')}
        className="mb-4"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Voltar
      </Button>

      <div className="mb-6">
        <h1 className="text-xl md:text-2xl font-bold mb-1">{decodeURIComponent(area || '')}</h1>
        <p className="text-sm text-muted-foreground">
          Selecione uma playlist para assistir
        </p>
      </div>

      {/* Barra de Pesquisa */}
      <div className="flex items-center gap-3 px-4 py-3 bg-muted rounded-xl mb-4">
        <Search className="w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          placeholder="Buscar playlist por nome..."
          className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground text-sm"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filteredPlaylists.length > 0 ? (
          filteredPlaylists.map((playlist) => (
            <Card
              key={playlist.id}
              className="cursor-pointer hover:scale-105 hover:shadow-2xl hover:-translate-y-1 transition-all border border-accent/20 hover:border-accent/50 bg-card group shadow-xl overflow-hidden"
              onClick={() => navigate(`/videoaulas/player?link=${encodeURIComponent(playlist.link)}`)}
            >
              <div className="relative aspect-video bg-secondary">
                {playlist.thumbnail ? (
                  <img
                    src={playlist.thumbnail}
                    alt={playlist.area}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Play className="w-12 h-12 text-accent" />
                  </div>
                )}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <Play className="w-12 h-12 text-white drop-shadow-lg" />
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-base text-foreground">{playlist.area}</h3>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="col-span-full text-center py-8">
            <p className="text-muted-foreground">Nenhuma playlist encontrada</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoaulasPlaylists;
