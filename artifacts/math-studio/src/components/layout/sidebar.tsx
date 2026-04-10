import { useState } from "react";
import {
  ChevronRight, ChevronDown, ChevronUp,
  Shapes, FunctionSquare, Infinity, LayoutGrid, Sparkles, Star,
  Box, Type, Palette,
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";

/* ─── Templates ─────────────────────────────────────────── */

type Template = { name: string; desc: string };

type Category = {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
  templates: Template[];
};

const CATEGORIES: Category[] = [
  {
    id: "geometry", name: "Geometry",
    icon: <Shapes className="h-3.5 w-3.5" />, color: "text-orange-500",
    templates: [
      { name: "Torus Knot",      desc: "3D parametric path" },
      { name: "Platonic Solids", desc: "Interactive polyhedra" },
      { name: "Non-Euclidean",   desc: "Hyperbolic disk model" },
      { name: "Möbius Strip",    desc: "One-sided surface" },
    ],
  },
  {
    id: "calculus", name: "Calculus",
    icon: <FunctionSquare className="h-3.5 w-3.5" />, color: "text-amber-500",
    templates: [
      { name: "Area under Curve", desc: "Riemann sum visualization" },
      { name: "Vector Field",     desc: "Gradient & divergence" },
      { name: "Taylor Series",    desc: "Polynomial approximation" },
      { name: "Fourier Transform",desc: "Signal decomposition" },
    ],
  },
  {
    id: "linear-algebra", name: "Linear Algebra",
    icon: <LayoutGrid className="h-3.5 w-3.5" />, color: "text-rose-500",
    templates: [
      { name: "Eigenvectors",     desc: "Matrix transformation" },
      { name: "Basis Vectors",    desc: "Span and linear combos" },
      { name: "SVD Decomposition",desc: "Singular value breakdown" },
    ],
  },
  {
    id: "fractals", name: "Fractals",
    icon: <Infinity className="h-3.5 w-3.5" />, color: "text-purple-500",
    templates: [
      { name: "Mandelbrot Set",      desc: "Deep zoom rendering" },
      { name: "Julia Set",           desc: "Complex plane exploration" },
      { name: "L-Systems",           desc: "Recursive generation" },
    ],
  },
  {
    id: "number-theory", name: "Number Theory",
    icon: <Sparkles className="h-3.5 w-3.5" />, color: "text-sky-500",
    templates: [
      { name: "Prime Spiral",       desc: "Ulam spiral visualization" },
      { name: "Collatz Conjecture", desc: "3n+1 animation" },
    ],
  },
];

/* ─── Asset library data ─────────────────────────────────── */

type AssetTab = "shapes" | "typography" | "palettes";

const ASSET_TABS: { id: AssetTab; label: string; icon: React.ReactNode }[] = [
  { id: "shapes",     label: "Shapes", icon: <Box     className="h-3 w-3" /> },
  { id: "typography", label: "Fonts",  icon: <Type    className="h-3 w-3" /> },
  { id: "palettes",   label: "Colors", icon: <Palette className="h-3 w-3" /> },
];

const SHAPE_ASSETS: { name: string; icon: React.ReactNode }[] = [
  { name: "Sphere",   icon: <svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="14" stroke="currentColor" strokeWidth="1.5"/><ellipse cx="20" cy="20" rx="14" ry="6" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2"/><line x1="20" y1="6" x2="20" y2="34" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2"/></svg> },
  { name: "Cube",     icon: <svg viewBox="0 0 40 40" fill="none"><rect x="10" y="16" width="18" height="18" stroke="currentColor" strokeWidth="1.5" rx="1"/><path d="M10 16 L18 8 L36 8 L28 16" stroke="currentColor" strokeWidth="1.5"/><line x1="28" y1="8" x2="28" y2="26" stroke="currentColor" strokeWidth="1.5"/></svg> },
  { name: "Torus",    icon: <svg viewBox="0 0 40 40" fill="none"><ellipse cx="20" cy="20" rx="14" ry="7" stroke="currentColor" strokeWidth="1.5"/><ellipse cx="20" cy="20" rx="6" ry="3" stroke="currentColor" strokeWidth="1"/></svg> },
  { name: "Cone",     icon: <svg viewBox="0 0 40 40" fill="none"><path d="M20 6 L34 34 L6 34 Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><ellipse cx="20" cy="34" rx="14" ry="3" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2"/></svg> },
  { name: "Cylinder", icon: <svg viewBox="0 0 40 40" fill="none"><ellipse cx="20" cy="12" rx="12" ry="4" stroke="currentColor" strokeWidth="1.5"/><ellipse cx="20" cy="28" rx="12" ry="4" stroke="currentColor" strokeWidth="1.5"/><line x1="8" y1="12" x2="8" y2="28" stroke="currentColor" strokeWidth="1.5"/><line x1="32" y1="12" x2="32" y2="28" stroke="currentColor" strokeWidth="1.5"/></svg> },
  { name: "Plane",    icon: <svg viewBox="0 0 40 40" fill="none"><path d="M4 28 L20 12 L36 28 L20 36 Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><line x1="4" y1="28" x2="36" y2="28" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2"/></svg> },
  { name: "Arrow",    icon: <svg viewBox="0 0 40 40" fill="none"><line x1="8" y1="20" x2="30" y2="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><path d="M24 13 L32 20 L24 27" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg> },
  { name: "Axis",     icon: <svg viewBox="0 0 40 40" fill="none"><line x1="8" y1="32" x2="32" y2="32" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><line x1="8" y1="32" x2="8" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><path d="M28 28 L33 32 L28 36" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="M4 12 L8 7 L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg> },
];

const FONT_ASSETS: { name: string; family: string; weight: string; italic?: boolean }[] = [
  { name: "Inter",     family: "Inter, sans-serif",         weight: "400" },
  { name: "Bold",      family: "Inter, sans-serif",         weight: "700" },
  { name: "Mono",      family: "JetBrains Mono, monospace", weight: "400" },
  { name: "Serif",     family: "Georgia, serif",            weight: "400" },
  { name: "Italic",    family: "Georgia, serif",            weight: "400", italic: true },
  { name: "Condensed", family: "Arial Narrow, sans-serif",  weight: "700" },
];

const PALETTE_ASSETS: { name: string; colors: string[] }[] = [
  { name: "Sunset",     colors: ["#f97316","#fb923c","#fbbf24","#fef08a"] },
  { name: "Ocean",      colors: ["#0ea5e9","#38bdf8","#7dd3fc","#e0f2fe"] },
  { name: "Forest",     colors: ["#16a34a","#4ade80","#bbf7d0","#f0fdf4"] },
  { name: "Neon",       colors: ["#a855f7","#ec4899","#f97316","#06b6d4"] },
  { name: "Mono",       colors: ["#111827","#374151","#9ca3af","#f9fafb"] },
  { name: "Warm",       colors: ["#dc2626","#ea580c","#d97706","#ca8a04"] },
];

/* ─── Sidebar ────────────────────────────────────────────── */

export function Sidebar() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    geometry: true,
    calculus: true,
  });
  const [assetOpen,   setAssetOpen]   = useState(false);
  const [activeAsset, setActiveAsset] = useState<AssetTab>("shapes");

  const toggle = (id: string) =>
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="w-60 border-r border-border bg-sidebar flex flex-col shrink-0 h-full overflow-hidden">

      {/* Templates header */}
      <div className="px-4 py-3 border-b border-border shrink-0">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Templates</p>
        <p className="text-[11px] text-muted-foreground/60 mt-0.5">Click to load into editor</p>
      </div>

      {/* Templates list */}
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
                        <span className="text-xs font-medium text-foreground group-hover:text-primary transition-colors truncate block">
                          {tpl.name}
                        </span>
                        <span className="text-[10px] text-muted-foreground/70 truncate block">{tpl.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* ── Asset Library ───────────────────────────────────── */}
      <div className={`border-t border-border shrink-0 flex flex-col transition-all duration-300 ease-in-out ${assetOpen ? "h-64" : "h-10"}`}>

        {/* Toggle header */}
        <div
          className="flex items-center justify-between px-3 h-10 cursor-pointer hover:bg-muted/30 transition-colors shrink-0"
          onClick={() => setAssetOpen(p => !p)}
          data-testid="button-asset-library-toggle"
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-foreground/80">
            <Box className="h-3.5 w-3.5 text-primary" />
            <span>Asset Library</span>
          </div>
          <Button variant="ghost" size="icon" className="h-5 w-5 text-muted-foreground rounded-md">
            {assetOpen ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
          </Button>
        </div>

        {/* Asset content */}
        {assetOpen && (
          <div className="flex flex-col flex-1 overflow-hidden border-t border-border/50">

            {/* Tab strip */}
            <div className="flex gap-0.5 px-2 pt-1.5 shrink-0">
              {ASSET_TABS.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveAsset(tab.id)}
                  data-testid={`button-asset-tab-${tab.id}`}
                  className={`flex items-center gap-1 px-2.5 py-1 text-[10px] font-semibold rounded-lg transition-colors ${
                    activeAsset === tab.id
                      ? "bg-primary/15 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Grid */}
            <div className="flex-1 overflow-y-auto p-2">

              {activeAsset === "shapes" && (
                <div className="grid grid-cols-4 gap-1.5">
                  {SHAPE_ASSETS.map((asset, i) => (
                    <div
                      key={i}
                      className="group relative aspect-square rounded-lg border border-border/60 bg-card hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer overflow-hidden"
                      data-testid={`asset-shape-${i}`}
                      title={asset.name}
                    >
                      <div className="absolute inset-0 flex items-center justify-center p-2 text-muted-foreground group-hover:text-primary transition-colors">
                        {asset.icon}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeAsset === "typography" && (
                <div className="grid grid-cols-3 gap-1.5">
                  {FONT_ASSETS.map((font, i) => (
                    <div
                      key={i}
                      className="group aspect-square rounded-lg border border-border/60 bg-card hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer flex flex-col items-center justify-center"
                      data-testid={`asset-font-${i}`}
                      title={font.name}
                    >
                      <span
                        className="text-xl text-foreground/80 group-hover:text-primary transition-colors select-none leading-none"
                        style={{
                          fontFamily: font.family,
                          fontWeight: font.weight,
                          fontStyle: font.italic ? "italic" : "normal",
                        }}
                      >
                        Aa
                      </span>
                      <span className="text-[8px] text-muted-foreground mt-1 truncate w-full text-center px-1">{font.name}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeAsset === "palettes" && (
                <div className="flex flex-col gap-1.5">
                  {PALETTE_ASSETS.map((palette, i) => (
                    <div
                      key={i}
                      className="group rounded-lg border border-border/60 bg-card hover:border-primary/50 transition-all cursor-pointer overflow-hidden"
                      data-testid={`asset-palette-${i}`}
                    >
                      <div className="flex h-7">
                        {palette.colors.map((color, ci) => (
                          <div key={ci} className="flex-1 h-full" style={{ backgroundColor: color }} />
                        ))}
                      </div>
                      <div className="px-2 py-0.5">
                        <span className="text-[9px] text-muted-foreground">{palette.name}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>
          </div>
        )}
      </div>
    </div>
  );
}
