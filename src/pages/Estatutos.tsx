import { useNavigate } from "react-router-dom";
import { FileText, Scale, Users, Accessibility, Shield, Gavel, ScrollText, Flag, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState, useMemo } from "react";

const Estatutos = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const estatutos = [
    { 
      id: "cidade", 
      abbr: "EC", 
      title: "Estatuto da Cidade",
      description: "Lei 10.257/2001",
      icon: Scale,
      borderColor: "border-l-[hsl(217,91%,60%)]",
      iconBg: "bg-[hsl(217,91%,60%)]/10",
      iconColor: "text-[hsl(217,91%,60%)]",
      shadowColor: "hover:shadow-[hsl(217,91%,60%)]/10"
    },
    { 
      id: "desarmamento", 
      abbr: "ED", 
      title: "Estatuto do Desarmamento",
      description: "Lei 10.826/2003",
      icon: Shield,
      borderColor: "border-l-[hsl(24,95%,53%)]",
      iconBg: "bg-[hsl(24,95%,53%)]/10",
      iconColor: "text-[hsl(24,95%,53%)]",
      shadowColor: "hover:shadow-[hsl(24,95%,53%)]/10"
    },
    { 
      id: "eca", 
      abbr: "ECA", 
      title: "Estatuto da Criança e do Adolescente",
      description: "Lei 8.069/1990",
      icon: Users,
      borderColor: "border-l-[hsl(262,83%,58%)]",
      iconBg: "bg-[hsl(262,83%,58%)]/10",
      iconColor: "text-[hsl(262,83%,58%)]",
      shadowColor: "hover:shadow-[hsl(262,83%,58%)]/10"
    },
    { 
      id: "idoso", 
      abbr: "EI", 
      title: "Estatuto do Idoso",
      description: "Lei 10.741/2003",
      icon: Accessibility,
      borderColor: "border-l-[hsl(271,76%,53%)]",
      iconBg: "bg-[hsl(271,76%,53%)]/10",
      iconColor: "text-[hsl(271,76%,53%)]",
      shadowColor: "hover:shadow-[hsl(271,76%,53%)]/10"
    },
    { 
      id: "igualdade-racial", 
      abbr: "EIR", 
      title: "Estatuto da Igualdade Racial",
      description: "Lei 12.288/2010",
      icon: Flag,
      borderColor: "border-l-[hsl(43,96%,56%)]",
      iconBg: "bg-[hsl(43,96%,56%)]/10",
      iconColor: "text-[hsl(43,96%,56%)]",
      shadowColor: "hover:shadow-[hsl(43,96%,56%)]/10"
    },
    { 
      id: "oab", 
      abbr: "EOAB", 
      title: "Estatuto da OAB",
      description: "Lei 8.906/1994",
      icon: Gavel,
      borderColor: "border-l-[hsl(160,84%,39%)]",
      iconBg: "bg-[hsl(160,84%,39%)]/10",
      iconColor: "text-[hsl(160,84%,39%)]",
      shadowColor: "hover:shadow-[hsl(160,84%,39%)]/10"
    },
    { 
      id: "pessoa-deficiencia", 
      abbr: "EPD", 
      title: "Estatuto da Pessoa com Deficiência",
      description: "Lei 13.146/2015",
      icon: Accessibility,
      borderColor: "border-l-[hsl(38,92%,50%)]",
      iconBg: "bg-[hsl(38,92%,50%)]/10",
      iconColor: "text-[hsl(38,92%,50%)]",
      shadowColor: "hover:shadow-[hsl(38,92%,50%)]/10"
    },
    { 
      id: "torcedor", 
      abbr: "ET", 
      title: "Estatuto do Torcedor",
      description: "Lei 10.671/2003",
      icon: ScrollText,
      borderColor: "border-l-[hsl(330,81%,60%)]",
      iconBg: "bg-[hsl(330,81%,60%)]/10",
      iconColor: "text-[hsl(330,81%,60%)]",
      shadowColor: "hover:shadow-[hsl(330,81%,60%)]/10"
    },
  ];

  const filteredEstatutos = useMemo(() => {
    if (!searchQuery.trim()) return estatutos;
    
    const query = searchQuery.toLowerCase();
    return estatutos.filter(estatuto => 
      estatuto.abbr.toLowerCase().includes(query) || 
      estatuto.title.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      <div className="px-4 py-6 max-w-4xl mx-auto">
        <div className="mb-6 animate-fade-in">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Estatutos e Leis Especiais</h2>
          <p className="text-muted-foreground">
            Acesse os principais estatutos brasileiros
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por abreviação ou nome..."
            className="pl-10 h-12 bg-card border-border"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Estatutos List */}
        <div className="space-y-3">
          {filteredEstatutos.length === 0 ? (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-secondary mb-3">
                <Search className="w-7 h-7 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground">
                Nenhum estatuto encontrado
              </p>
            </div>
          ) : (
            filteredEstatutos.map((estatuto, index) => {
              const Icon = estatuto.icon;
              return (
                <button
                  key={estatuto.id}
                  onClick={() => navigate(`/estatuto/${estatuto.id}`)}
                  className={`w-full bg-card hover:bg-card/80 border border-border ${estatuto.borderColor} border-l-4 rounded-xl p-5 flex items-center gap-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl ${estatuto.shadowColor} group animate-fade-in`}
                  style={{
                    animationDelay: `${index * 0.05}s`,
                    animationFillMode: 'backwards'
                  }}
                >
                  <div className={`${estatuto.iconBg} rounded-full p-3 transition-all`}>
                    <Icon className={`w-6 h-6 ${estatuto.iconColor}`} />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-lg font-bold ${estatuto.iconColor}`}>{estatuto.abbr}</span>
                      <span className="text-sm text-muted-foreground">•</span>
                      <span className="text-sm font-semibold text-foreground">{estatuto.title}</span>
                    </div>
                  </div>
                  <ChevronRight className={`w-5 h-5 text-muted-foreground group-hover:${estatuto.iconColor} transition-colors`} />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default Estatutos;
