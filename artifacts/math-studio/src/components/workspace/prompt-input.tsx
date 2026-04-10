import { useState } from "react";
import { ArrowUp, Sparkles, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PromptInputProps {
  onSubmit?: (prompt: string) => void;
}

const SUGGESTIONS = [
  "Animate a rotating Mandelbrot set zoom",
  "Show Fourier series building a square wave",
  "Visualize eigenvector transformations in 3D",
  "Draw a parametric Lissajous curve",
];

export function PromptInput({ onSubmit }: PromptInputProps) {
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);

  const handleSubmit = () => {
    if (!value.trim()) return;
    onSubmit?.(value.trim());
    setValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="flex flex-col h-full bg-background p-4">
      <div className="flex-1 flex flex-col justify-center max-w-2xl mx-auto w-full gap-6">
        <div className="text-center space-y-1.5">
          <h2 className="text-lg font-semibold text-foreground">Describe your animation</h2>
          <p className="text-sm text-muted-foreground">
            Tell Manim Studio what you want to animate and it will generate the code for you.
          </p>
        </div>

        <div
          className={`relative flex flex-col bg-card border rounded-2xl shadow-sm transition-all duration-200 ${
            focused
              ? "border-primary/60 shadow-md glow-orange"
              : "border-border hover:border-border/80"
          }`}
        >
          <div className="flex items-start gap-3 px-4 pt-3.5 pb-2">
            <Sparkles className="h-4 w-4 text-primary mt-0.5 shrink-0" />
            <textarea
              rows={3}
              value={value}
              onChange={e => setValue(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onKeyDown={handleKeyDown}
              placeholder="e.g. 'Animate a 3D rotation of a torus knot with glowing orange edges'"
              className="flex-1 bg-transparent border-none outline-none text-sm text-foreground placeholder:text-muted-foreground resize-none leading-relaxed"
              data-testid="input-prompt"
            />
          </div>

          <div className="flex items-center justify-between px-3 pb-2.5">
            <p className="text-[11px] text-muted-foreground/50">
              Press Enter to generate &middot; Shift+Enter for new line
            </p>
            <Button
              size="icon"
              disabled={!value.trim()}
              onClick={handleSubmit}
              className="h-8 w-8 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-30 shrink-0 shadow-sm"
              data-testid="button-send-prompt"
            >
              <ArrowUp className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {SUGGESTIONS.map((s, i) => (
            <button
              key={i}
              onClick={() => setValue(s)}
              className="text-left text-[12px] text-muted-foreground hover:text-primary bg-muted/40 hover:bg-primary/10 border border-border/60 hover:border-primary/40 rounded-xl px-3 py-2.5 transition-colors cursor-pointer leading-snug"
              data-testid={`button-suggestion-${i}`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-center gap-1.5">
          <Lightbulb className="h-3 w-3 text-muted-foreground/50" />
          <p className="text-[11px] text-muted-foreground/50">
            Describe the math, the motion, and the visual style you want.
          </p>
        </div>
      </div>
    </div>
  );
}
