import { ChevronUp, ChevronDown, Package2, Image as ImageIcon, Type, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AssetLibraryProps {
  isOpen: boolean;
  onToggle: () => void;
}

const TABS = [
  { id: "shapes", label: "Shapes", icon: <Package2 className="h-3 w-3" /> },
  { id: "textures", label: "Textures", icon: <ImageIcon className="h-3 w-3" /> },
  { id: "typography", label: "Typography", icon: <Type className="h-3 w-3" /> },
  { id: "palettes", label: "Palettes", icon: <Palette className="h-3 w-3" /> },
];

export function AssetLibrary({ isOpen, onToggle }: AssetLibraryProps) {
  return (
    <div className={`border-t border-border/40 bg-background/80 backdrop-blur shrink-0 transition-all duration-300 ease-in-out flex flex-col ${isOpen ? "h-64" : "h-10"}`}>
      <div className="flex items-center justify-between px-4 h-10 shrink-0 cursor-pointer" onClick={onToggle}>
        <div className="flex items-center gap-2 text-xs font-medium text-foreground/80">
          <Package2 className="h-3.5 w-3.5 text-muted-foreground" />
          <span>Asset Library</span>
        </div>
        <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground">
          {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
        </Button>
      </div>

      {isOpen && (
        <div className="flex flex-1 overflow-hidden border-t border-border/20">
          <div className="w-40 border-r border-border/20 p-2 flex flex-col gap-1 shrink-0 bg-muted/10">
            {TABS.map(tab => (
              <Button key={tab.id} variant="ghost" className="justify-start h-8 text-xs font-medium text-muted-foreground hover:text-foreground">
                <span className="mr-2 opacity-70">{tab.icon}</span>
                {tab.label}
              </Button>
            ))}
          </div>
          
          <div className="flex-1 p-4 overflow-y-auto">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="group relative aspect-square rounded-md border border-border/50 bg-card overflow-hidden hover:border-primary/50 transition-colors cursor-pointer shadow-sm">
                  <div className="absolute inset-0 flex items-center justify-center p-4">
                    <div className={`w-full h-full rounded-sm ${i % 3 === 0 ? 'bg-primary/20' : i % 3 === 1 ? 'bg-secondary/20' : 'bg-muted'} group-hover:scale-105 transition-transform duration-300`}></div>
                  </div>
                  <div className="absolute bottom-0 inset-x-0 p-1.5 bg-black/60 backdrop-blur-md translate-y-full group-hover:translate-y-0 transition-transform">
                    <span className="text-[9px] font-medium text-white block truncate">Asset_{i+1}.obj</span>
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