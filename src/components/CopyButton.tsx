import { Share2 } from "lucide-react";

interface CopyButtonProps {
  text: string;
  articleNumber: string;
}

export const CopyButton = ({ text, articleNumber }: CopyButtonProps) => {
  const handleShare = async () => {
    const fullText = `Art. ${articleNumber}\n\n${text}`;
    const encodedText = encodeURIComponent(fullText);
    
    // Abre o WhatsApp com o texto
    const whatsappUrl = `https://wa.me/?text=${encodedText}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="absolute top-4 right-4 z-10">
      <button
        onClick={handleShare}
        className="flex items-center gap-1.5 px-2.5 py-1.5 bg-secondary/50 hover:bg-secondary text-foreground rounded-lg transition-all hover:scale-105 border border-border"
        title="Compartilhar no WhatsApp"
      >
        <Share2 className="w-3.5 h-3.5" />
        <span className="text-xs font-medium">Compartilhar</span>
      </button>
    </div>
  );
};
