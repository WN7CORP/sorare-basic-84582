import { useNavigate } from "react-router-dom";
import { Scale, Gavel, FileText, Sword, Briefcase, Shield, DollarSign, Droplets, Plane, Radio, Building2, Mountain, ChevronRight, BookOpen, Car, ArrowLeft, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState, useMemo } from "react";

const Codigos = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  
  const codes = [{
    id: "cc",
    abbr: "CC",
    title: "Código Civil",
    description: "Lei 10.406/2002",
    icon: Scale,
    borderColor: "border-l-[hsl(217,91%,60%)]",
    iconBg: "bg-[hsl(217,91%,60%)]/10",
    iconColor: "text-[hsl(217,91%,60%)]",
    shadowColor: "hover:shadow-[hsl(217,91%,60%)]/10"
  }, {
    id: "cp",
    abbr: "CP",
    title: "Código Penal",
    description: "Decreto-Lei 2.848/1940",
    icon: Gavel,
    borderColor: "border-l-[hsl(24,95%,53%)]",
    iconBg: "bg-[hsl(24,95%,53%)]/10",
    iconColor: "text-[hsl(24,95%,53%)]",
    shadowColor: "hover:shadow-[hsl(24,95%,53%)]/10"
  }, {
    id: "cpc",
    abbr: "CPC",
    title: "Código de Processo Civil",
    description: "Lei 13.105/2015",
    icon: FileText,
    borderColor: "border-l-[hsl(262,83%,58%)]",
    iconBg: "bg-[hsl(262,83%,58%)]/10",
    iconColor: "text-[hsl(262,83%,58%)]",
    shadowColor: "hover:shadow-[hsl(262,83%,58%)]/10"
  }, {
    id: "cpp",
    abbr: "CPP",
    title: "Código de Processo Penal",
    description: "Decreto-Lei 3.689/1941",
    icon: Sword,
    borderColor: "border-l-[hsl(271,76%,53%)]",
    iconBg: "bg-[hsl(271,76%,53%)]/10",
    iconColor: "text-[hsl(271,76%,53%)]",
    shadowColor: "hover:shadow-[hsl(271,76%,53%)]/10"
  }, {
    id: "clt",
    abbr: "CLT",
    title: "Consolidação das Leis do Trabalho",
    description: "Decreto-Lei 5.452/1943",
    icon: Briefcase,
    borderColor: "border-l-[hsl(43,96%,56%)]",
    iconBg: "bg-[hsl(43,96%,56%)]/10",
    iconColor: "text-[hsl(43,96%,56%)]",
    shadowColor: "hover:shadow-[hsl(43,96%,56%)]/10"
  }, {
    id: "cdc",
    abbr: "CDC",
    title: "Código de Defesa do Consumidor",
    description: "Lei 8.078/1990",
    icon: Shield,
    borderColor: "border-l-[hsl(160,84%,39%)]",
    iconBg: "bg-[hsl(160,84%,39%)]/10",
    iconColor: "text-[hsl(160,84%,39%)]",
    shadowColor: "hover:shadow-[hsl(160,84%,39%)]/10"
  }, {
    id: "ctn",
    abbr: "CTN",
    title: "Código Tributário Nacional",
    description: "Lei 5.172/1966",
    icon: DollarSign,
    borderColor: "border-l-[hsl(38,92%,50%)]",
    iconBg: "bg-[hsl(38,92%,50%)]/10",
    iconColor: "text-[hsl(38,92%,50%)]",
    shadowColor: "hover:shadow-[hsl(38,92%,50%)]/10"
  }, {
    id: "ctb",
    abbr: "CTB",
    title: "Código de Trânsito Brasileiro",
    description: "Lei 9.503/1997",
    icon: Car,
    borderColor: "border-l-[hsl(330,81%,60%)]",
    iconBg: "bg-[hsl(330,81%,60%)]/10",
    iconColor: "text-[hsl(330,81%,60%)]",
    shadowColor: "hover:shadow-[hsl(330,81%,60%)]/10"
  }, {
    id: "ce",
    abbr: "CE",
    title: "Código Eleitoral",
    description: "Lei 4.737/1965",
    icon: Scale,
    borderColor: "border-l-[hsl(239,84%,67%)]",
    iconBg: "bg-[hsl(239,84%,67%)]/10",
    iconColor: "text-[hsl(239,84%,67%)]",
    shadowColor: "hover:shadow-[hsl(239,84%,67%)]/10"
  }, {
    id: "ca",
    abbr: "CA",
    title: "Código de Águas",
    description: "Decreto 24.643/1934",
    icon: Droplets,
    borderColor: "border-l-[hsl(189,94%,43%)]",
    iconBg: "bg-[hsl(189,94%,43%)]/10",
    iconColor: "text-[hsl(189,94%,43%)]",
    shadowColor: "hover:shadow-[hsl(189,94%,43%)]/10"
  }, {
    id: "cba",
    abbr: "CBA",
    title: "Código Brasileiro de Aeronáutica",
    description: "Lei 7.565/1986",
    icon: Plane,
    borderColor: "border-l-[hsl(199,89%,48%)]",
    iconBg: "bg-[hsl(199,89%,48%)]/10",
    iconColor: "text-[hsl(199,89%,48%)]",
    shadowColor: "hover:shadow-[hsl(199,89%,48%)]/10"
  }, {
    id: "cbt",
    abbr: "CBT",
    title: "Código Brasileiro de Telecomunicações",
    description: "Lei 4.117/1962",
    icon: Radio,
    borderColor: "border-l-[hsl(258,90%,66%)]",
    iconBg: "bg-[hsl(258,90%,66%)]/10",
    iconColor: "text-[hsl(258,90%,66%)]",
    shadowColor: "hover:shadow-[hsl(258,90%,66%)]/10"
  }, {
    id: "ccom",
    abbr: "CCOM",
    title: "Código Comercial",
    description: "Lei 556/1850",
    icon: Building2,
    borderColor: "border-l-[hsl(160,84%,39%)]",
    iconBg: "bg-[hsl(160,84%,39%)]/10",
    iconColor: "text-[hsl(160,84%,39%)]",
    shadowColor: "hover:shadow-[hsl(160,84%,39%)]/10"
  }, {
    id: "cdm",
    abbr: "CDM",
    title: "Código de Minas",
    description: "Decreto-Lei 227/1967",
    icon: Mountain,
    borderColor: "border-l-[hsl(66,70%,54%)]",
    iconBg: "bg-[hsl(66,70%,54%)]/10",
    iconColor: "text-[hsl(66,70%,54%)]",
    shadowColor: "hover:shadow-[hsl(66,70%,54%)]/10"
  }];

  const filteredCodes = useMemo(() => {
    if (!searchQuery.trim()) return codes;
    
    const query = searchQuery.toLowerCase();
    return codes.filter(code => 
      code.abbr.toLowerCase().includes(query) || 
      code.title.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return <div className="min-h-screen bg-background text-foreground pb-20">
      <div className="px-4 py-6 max-w-4xl mx-auto">
        <div className="mb-6 animate-fade-in">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Códigos & Leis</h2>
          <p className="text-muted-foreground">
            Acesse os principais códigos do direito brasileiro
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

        {/* Codes List */}
        <div className="space-y-3">
          {filteredCodes.length === 0 ? (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-secondary mb-3">
                <Search className="w-7 h-7 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground">
                Nenhum código encontrado
              </p>
            </div>
          ) : (
            filteredCodes.map((code, index) => {
              const Icon = code.icon;
              return <button 
                key={code.id} 
                onClick={() => navigate(`/codigo/${code.id}`)} 
                className={`w-full bg-card hover:bg-card/80 border border-border ${code.borderColor} border-l-4 rounded-xl p-5 flex items-center gap-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl ${code.shadowColor} group animate-fade-in`}
                style={{
                  animationDelay: `${index * 0.05}s`,
                  animationFillMode: 'backwards'
                }}
              >
                <div className={`${code.iconBg} rounded-full p-3 transition-all`}>
                  <Icon className={`w-6 h-6 ${code.iconColor}`} />
                </div>
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-lg font-bold ${code.iconColor}`}>{code.abbr}</span>
                    <span className="text-sm text-muted-foreground">•</span>
                    <span className="text-sm font-semibold text-foreground">{code.title}</span>
                  </div>
                </div>
                <ChevronRight className={`w-5 h-5 text-muted-foreground group-hover:${code.iconColor} transition-colors`} />
              </button>;
            })
          )}
        </div>
      </div>
    </div>;
};
export default Codigos;