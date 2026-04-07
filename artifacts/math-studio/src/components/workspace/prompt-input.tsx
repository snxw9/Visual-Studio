import { useState } from "react";
import { ArrowUp, Sparkles, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";

const SUGGESTIONS = [
  "Animate a rotating Mandelbrot set zoom",
  "Show Fourier series building a square wave",
  "Visualize eigenvector transformations in 3D",
  "Draw a parametric Lissajous curve",
];

export function PromptInput() {
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);

  return (
    <div className="px-4 pt-4 pb-3 shrink-0 z-10 bg-background border-b border-border">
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
            rows={1}
            value={value}
            onChange={e => setValue(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Describe your animation... e.g. 'Animate a 3D rotation of a torus knot with glowing edges'"
            className="flex-1 bg-transparent border-none outline-none text-sm text-foreground placeholder:text-muted-foreground resize-none min-h-[28px] leading-relaxed"
            style={{ fieldSizing: "content" } as React.CSSProperties}
            data-testid="input-prompt"
          />
        </div>

        <div className="flex items-center justify-between px-3 pb-2.5">
          <div className="flex items-center gap-1 flex-wrap">
            {SUGGESTIONS.slice(0, 2).map((s, i) => (
              <button
                key={i}
                onClick={() => setValue(s)}
                className="text-[11px] text-muted-foreground hover:text-primary bg-muted/60 hover:bg-primary/10 border border-border/60 hover:border-primary/40 rounded-lg px-2.5 py-1 transition-colors cursor-pointer"
                data-testid={`button-suggestion-${i}`}
              >
                {s}
              </button>
            ))}
          </div>

          <Button
            size="icon"
            disabled={!value.trim()}
            className="h-8 w-8 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-30 shrink-0 shadow-sm"
            data-testid="button-send-prompt"
          >
            <ArrowUp className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-1.5 mt-2 px-1">
        <Lightbulb className="h-3 w-3 text-muted-foreground/60" />
        <p className="text-[11px] text-muted-foreground/60">
          Try describing the math, the motion, and the visual style you want.
        </p>
      </div>
    </div>
  );
}
