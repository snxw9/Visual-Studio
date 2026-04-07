import { Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PromptInput() {
  return (
    <div className="p-3 border-b border-border/40 bg-background/50 shrink-0 z-10">
      <div className="relative group flex items-center bg-card border border-border/50 rounded-full shadow-sm focus-within:ring-1 focus-within:ring-primary/50 focus-within:border-primary/50 transition-all px-1 py-1">
        <div className="pl-3 pr-2 flex items-center justify-center text-primary/70">
          <Sparkles className="h-4 w-4" />
        </div>
        <input 
          type="text" 
          placeholder="Describe your animation... (e.g. 'Animate a 3D rotation of a torus knot')" 
          className="flex-1 bg-transparent border-none outline-none text-sm text-foreground placeholder:text-muted-foreground h-9"
        />
        <Button size="icon" className="h-8 w-8 rounded-full bg-primary/10 hover:bg-primary/20 text-primary shrink-0 mr-0.5">
          <Send className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
}