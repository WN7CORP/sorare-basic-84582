import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Components } from "react-markdown";

interface ExplicacaoSimpleModalProps {
  isOpen: boolean;
  onClose: () => void;
  titulo: string;
  conteudo: string;
}

const ExplicacaoSimpleModal = ({
  isOpen,
  onClose,
  titulo,
  conteudo
}: ExplicacaoSimpleModalProps) => {
  const customComponents: Components = {
    strong: ({ children }) => {
      return <strong className="text-foreground font-bold">{children}</strong>;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col">
      {/* Header */}
      <div className="border-b border-border bg-card/95 backdrop-blur-lg px-3 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-sm font-bold">{titulo}</h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto p-4 pb-24">
          <div className="animate-fade-in prose prose-invert max-w-none 
            prose-p:my-5 prose-p:leading-relaxed prose-p:text-base prose-p:text-foreground
            prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-foreground
            prose-h1:text-3xl prose-h1:text-primary prose-h1:mt-0 prose-h1:mb-8 prose-h1:pb-6 prose-h1:border-b-2 prose-h1:border-primary/40
            prose-h2:text-2xl prose-h2:text-primary prose-h2:mt-12 prose-h2:mb-6 prose-h2:pt-3
            prose-h3:text-lg prose-h3:text-primary/90 prose-h3:mt-8 prose-h3:mb-4 
            prose-ul:my-5 prose-ul:space-y-2 prose-ul:text-base prose-ul:text-foreground
            prose-ol:my-5 prose-ol:space-y-2 prose-ol:text-base prose-ol:text-foreground
            prose-li:my-2 prose-li:leading-relaxed prose-li:text-base prose-li:text-foreground
            prose-strong:text-foreground prose-strong:font-bold
            prose-code:bg-secondary/60 prose-code:px-2 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:text-primary
            prose-pre:bg-secondary/50 prose-pre:p-4 prose-pre:my-6 prose-pre:rounded-lg prose-pre:border prose-pre:border-border/30
            prose-blockquote:border-l-primary prose-blockquote:border-l-4 prose-blockquote:pl-6 prose-blockquote:my-8 prose-blockquote:italic prose-blockquote:py-5 prose-blockquote:text-foreground/90 prose-blockquote:text-base prose-blockquote:bg-secondary/30 prose-blockquote:rounded-r-lg
            prose-hr:border-border/40 prose-hr:my-10
            prose-a:text-primary prose-a:underline prose-a:decoration-primary/30 hover:prose-a:decoration-primary"
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={customComponents}>
              {conteudo}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExplicacaoSimpleModal;
