import { useState } from "react";
import { ChevronUp, ChevronDown, Box, ImageIcon, Type, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AssetLibraryProps {
  isOpen: boolean;
  onToggle: () => void;
}

type Tab = "shapes" | "textures" | "typography" | "palettes";

const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: "shapes", label: "Shapes", icon: <Box className="h-3.5 w-3.5" /> },
  { id: "textures", label: "Textures", icon: <ImageIcon className="h-3.5 w-3.5" /> },
  { id: "typography", label: "Fonts", icon: <Type className="h-3.5 w-3.5" /> },
  { id: "palettes", label: "Palettes", icon: <Palette className="h-3.5 w-3.5" /> },
];

const ASSET_COLORS = [
  "bg-orange-500/25",
  "bg-amber-500/25",
  "bg-rose-500/25",
  "bg-purple-500/25",
  "bg-sky-500/25",
  "bg-emerald-500/25",
  "bg-orange-400/20",
  "bg-pink-500/20",
  "bg-yellow-500/20",
  "bg-indigo-500/25",
  "bg-red-500/20",
  "bg-cyan-500/20",
];

const ASSET_NAMES = [
  "Sphere.obj", "Cube.obj", "Torus.obj", "Cone.obj",
  "Icosphere.obj", "Cylinder.obj", "Plane.obj", "Knot.obj",
  "Spiral.obj", "Grid.obj", "Arrow.obj", "Axis.obj",
];

export function AssetLibrary({ isOpen, onToggle }: AssetLibraryProps) {
  const [activeTab, setActiveTab] = useState<Tab>("shapes");

  return (
    <div
      className={`border-t border-border bg-background shrink-0 transition-all duration-300 ease-in-out flex flex-col ${
        isOpen ? "h-56" : "h-10"
      }`}
    >
      <div
        className="flex items-center justify-between px-4 h-10 shrink-0 cursor-pointer hover:bg-muted/30 transition-colors"
        onClick={onToggle}
        data-testid="button-asset-library-toggle"
      >
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground/80">
          <Box className="h-3.5 w-3.5 text-primary" />
          <span>Asset Library</span>
          {isOpen && (
            <span className="text-[10px] text-muted-foreground font-normal ml-1">
              {ASSET_NAMES.length} assets
            </span>
          )}
        </div>
        <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground rounded-md">
          {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
        </Button>
      </div>

      {isOpen && (
        <div className="flex flex-1 overflow-hidden border-t border-border/50">
          {/* Tab navigation */}
          <div className="w-32 border-r border-border/50 p-1.5 flex flex-col gap-0.5 shrink-0 bg-sidebar">
            {TABS.map(tab => (
              <Button
                key={tab.id}
                variant="ghost"
                className={`justify-start h-8 text-xs font-medium rounded-xl gap-2 transition-colors ${
                  activeTab === tab.id
                    ? "bg-primary/15 text-primary hover:bg-primary/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                }`}
                onClick={() => setActiveTab(tab.id)}
                data-testid={`button-asset-tab-${tab.id}`}
              >
                {tab.icon}
                {tab.label}
              </Button>
            ))}
          </div>

          {/* Asset grid */}
          <div className="flex-1 p-3 overflow-y-auto">
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2.5">
              {ASSET_NAMES.map((name, i) => (
                <div
                  key={i}
                  className="group relative aspect-square rounded-xl border border-border/60 bg-card overflow-hidden hover:border-primary/50 hover:shadow-sm transition-all cursor-pointer"
                  data-testid={`asset-item-${i}`}
                >
                  <div className="absolute inset-0 flex items-center justify-center p-3">
                    <div
                      className={`w-full h-full rounded-lg ${ASSET_COLORS[i % ASSET_COLORS.length]} group-hover:scale-110 transition-transform duration-200`}
                    />
                  </div>
                  <div className="absolute bottom-0 inset-x-0 p-1 bg-background/80 backdrop-blur-sm translate-y-full group-hover:translate-y-0 transition-transform duration-150 rounded-b-xl">
                    <span className="text-[9px] font-medium text-foreground block truncate text-center">
                      {name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
