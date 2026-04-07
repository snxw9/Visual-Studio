import { useState } from "react";
import { ChevronRight, ChevronDown, Shapes, FunctionSquare, Infinity, LayoutGrid, Sparkles, Star } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type Template = {
  name: string;
  desc: string;
  hot?: boolean;
};

type Category = {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
  templates: Template[];
};

const CATEGORIES: Category[] = [
  {
    id: "geometry",
    name: "Geometry",
    icon: <Shapes className="h-3.5 w-3.5" />,
    color: "text-orange-500",
    templates: [
      { name: "Torus Knot", desc: "3D parametric path", hot: true },
      { name: "Platonic Solids", desc: "Interactive polyhedra" },
      { name: "Non-Euclidean", desc: "Hyperbolic disk model" },
      { name: "Möbius Strip", desc: "One-sided surface" },
    ]
  },
  {
    id: "calculus",
    name: "Calculus",
    icon: <FunctionSquare className="h-3.5 w-3.5" />,
    color: "text-amber-500",
    templates: [
      { name: "Area under Curve", desc: "Riemann sum visualization", hot: true },
      { name: "Vector Field", desc: "Gradient & divergence" },
      { name: "Taylor Series", desc: "Polynomial approximation" },
      { name: "Fourier Transform", desc: "Signal decomposition" },
    ]
  },
  {
    id: "linear-algebra",
    name: "Linear Algebra",
    icon: <LayoutGrid className="h-3.5 w-3.5" />,
    color: "text-rose-500",
    templates: [
      { name: "Eigenvectors", desc: "Matrix transformation" },
      { name: "Basis Vectors", desc: "Span and linear combos" },
      { name: "SVD Decomposition", desc: "Singular value breakdown" },
    ]
  },
  {
    id: "fractals",
    name: "Fractals",
    icon: <Infinity className="h-3.5 w-3.5" />,
    color: "text-purple-500",
    templates: [
      { name: "Mandelbrot Set", desc: "Deep zoom rendering", hot: true },
      { name: "Julia Set", desc: "Complex plane exploration" },
      { name: "L-Systems", desc: "Recursive generation" },
    ]
  },
  {
    id: "number-theory",
    name: "Number Theory",
    icon: <Sparkles className="h-3.5 w-3.5" />,
    color: "text-sky-500",
    templates: [
      { name: "Prime Spiral", desc: "Ulam spiral visualization" },
      { name: "Collatz Conjecture", desc: "3n+1 animation" },
    ]
  }
];

export function Sidebar() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    geometry: true,
    calculus: true,
  });

  const toggle = (id: string) =>
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="w-60 border-r border-border bg-sidebar flex flex-col shrink-0">
      <div className="px-4 py-3 border-b border-border">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Templates</p>
        <p className="text-[11px] text-muted-foreground/60 mt-0.5">Click to load into editor</p>
      </div>

      <ScrollArea className="flex-1 h-0">
        <div className="p-2 space-y-0.5">
          {CATEGORIES.map(category => (
            <div key={category.id}>
              <Button
                variant="ghost"
                className="w-full justify-start h-9 px-2.5 text-sm font-semibold text-foreground hover:bg-accent hover:text-accent-foreground rounded-xl"
                onClick={() => toggle(category.id)}
                data-testid={`button-category-${category.id}`}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-2.5">
                    <span className={category.color}>{category.icon}</span>
                    <span>{category.name}</span>
                  </div>
                  {expanded[category.id]
                    ? <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                    : <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                  }
                </div>
              </Button>

              {expanded[category.id] && (
                <div className="pl-3 pr-1 pb-1 space-y-0.5">
                  {category.templates.map((tpl, i) => (
                    <div
                      key={i}
                      className="group flex items-start gap-2.5 py-2 px-2.5 rounded-xl hover:bg-accent cursor-pointer transition-colors"
                      data-testid={`template-${category.id}-${i}`}
                    >
                      <Star className="h-3 w-3 mt-0.5 text-muted-foreground/40 group-hover:text-primary shrink-0 transition-colors" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-medium text-foreground group-hover:text-primary transition-colors truncate">
                            {tpl.name}
                          </span>
                          {tpl.hot && (
                            <Badge className="h-4 px-1 text-[9px] font-semibold bg-primary/15 text-primary border-0 shrink-0">
                              Hot
                            </Badge>
                          )}
                        </div>
                        <span className="text-[10px] text-muted-foreground/70 truncate block">{tpl.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="p-3 m-2 mt-4 rounded-xl bg-primary/10 border border-primary/20">
          <p className="text-xs font-semibold text-primary mb-0.5">Share your animation</p>
          <p className="text-[11px] text-muted-foreground leading-snug">
            Export and share with the MathStudio community.
          </p>
        </div>
      </ScrollArea>
    </div>
  );
}
