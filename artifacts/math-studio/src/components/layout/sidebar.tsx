import { useState } from "react";
import { ChevronRight, ChevronDown, Shapes, FunctionSquare, Infinity, PenTool, Hash, LayoutGrid } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";

type Category = {
  id: string;
  name: string;
  icon: React.ReactNode;
  templates: { name: string; desc: string }[];
};

const CATEGORIES: Category[] = [
  {
    id: "geometry",
    name: "Geometry",
    icon: <Shapes className="h-4 w-4" />,
    templates: [
      { name: "Torus Knot", desc: "3D parametric path" },
      { name: "Platonic Solids", desc: "Interactive polyhedra" },
      { name: "Non-Euclidean", desc: "Hyperbolic disk model" },
    ]
  },
  {
    id: "calculus",
    name: "Calculus",
    icon: <FunctionSquare className="h-4 w-4" />,
    templates: [
      { name: "Area under Curve", desc: "Riemann sum visualization" },
      { name: "Vector Field", desc: "Gradient & divergence" },
      { name: "Taylor Series", desc: "Polynomial approximation" },
    ]
  },
  {
    id: "linear-algebra",
    name: "Linear Algebra",
    icon: <LayoutGrid className="h-4 w-4" />,
    templates: [
      { name: "Eigenvectors", desc: "Matrix transformation" },
      { name: "Basis Vectors", desc: "Span and linear combos" },
    ]
  },
  {
    id: "fractals",
    name: "Fractals",
    icon: <Infinity className="h-4 w-4" />,
    templates: [
      { name: "Mandelbrot", desc: "Deep zoom rendering" },
      { name: "L-Systems", desc: "Recursive generation" },
    ]
  }
];

export function Sidebar() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    geometry: true,
    calculus: true
  });

  const toggleCategory = (id: string) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="w-64 border-r border-border/40 bg-background/50 flex flex-col shrink-0">
      <div className="p-3 border-b border-border/40">
        <h2 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">Templates</h2>
      </div>
      <ScrollArea className="flex-1 h-0">
        <div className="p-2 space-y-1">
          {CATEGORIES.map(category => (
            <div key={category.id} className="mb-2">
              <Button
                variant="ghost"
                className="w-full justify-start h-8 px-2 text-sm font-medium text-foreground hover:bg-muted/50 hover:text-foreground"
                onClick={() => toggleCategory(category.id)}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-2">
                    <span className="text-primary/70">{category.icon}</span>
                    {category.name}
                  </div>
                  {expanded[category.id] ? (
                    <ChevronDown className="h-3.5 w-3.5 text-muted-foreground/70" />
                  ) : (
                    <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/70" />
                  )}
                </div>
              </Button>
              
              {expanded[category.id] && (
                <div className="pl-6 pr-2 py-1 space-y-0.5">
                  {category.templates.map((template, i) => (
                    <div 
                      key={i}
                      className="group flex flex-col py-1.5 px-2 rounded-md hover:bg-muted/60 cursor-pointer transition-colors"
                    >
                      <span className="text-xs font-medium text-foreground/90 group-hover:text-primary transition-colors">{template.name}</span>
                      <span className="text-[10px] text-muted-foreground/70 truncate">{template.desc}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}