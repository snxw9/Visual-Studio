import { Play, Pause, SkipBack, SkipForward, Maximize, Download, MonitorPlay } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";

export function VideoOutput() {
  return (
    <div className="flex flex-col h-full w-full relative group">
      <div className="flex items-center justify-between h-9 px-3 border-b border-border/40 bg-card shrink-0">
        <div className="flex items-center gap-2 text-xs font-medium text-foreground/80">
          <MonitorPlay className="h-3.5 w-3.5 text-secondary/70" />
          <span>Preview</span>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-[9px] h-5 px-1.5 font-mono border-border/50 text-muted-foreground">1080p</Badge>
          <Badge variant="outline" className="text-[9px] h-5 px-1.5 font-mono border-border/50 text-primary">60 FPS</Badge>
        </div>
      </div>
      
      {/* Viewport - Dark gradient to simulate 3D space */}
      <div className="flex-1 bg-gradient-to-b from-[#050508] to-[#0a0a10] relative flex items-center justify-center overflow-hidden">
        {/* Placeholder for the actual canvas/video */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]"></div>
        
        {/* Abstract mathematical shape placeholder */}
        <div className="relative w-64 h-64 border border-primary/20 rounded-full flex items-center justify-center animate-[spin_20s_linear_infinite]">
          <div className="absolute w-full h-full border border-secondary/20 rounded-full rotate-45 scale-y-50"></div>
          <div className="absolute w-full h-full border border-primary/20 rounded-full -rotate-45 scale-y-50"></div>
          <div className="absolute w-16 h-16 bg-primary/20 blur-2xl rounded-full"></div>
        </div>

        {/* Timecode overlay */}
        <div className="absolute top-4 right-4 font-mono text-[10px] text-white/50 bg-black/50 px-2 py-1 rounded backdrop-blur-sm border border-white/10">
          00:00:12:45
        </div>
      </div>

      {/* Playback Controls */}
      <div className="h-16 border-t border-border/40 bg-card shrink-0 flex flex-col px-3 justify-center gap-2">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-muted-foreground w-8 text-right">0:12</span>
          <Slider defaultValue={[20]} max={100} step={1} className="flex-1" />
          <span className="text-[10px] font-mono text-muted-foreground w-8">1:00</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground">
              <SkipBack className="h-3.5 w-3.5" />
            </Button>
            <Button variant="secondary" size="icon" className="h-7 w-7 bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary rounded-full">
              <Pause className="h-3.5 w-3.5 fill-current" />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground">
              <SkipForward className="h-3.5 w-3.5" />
            </Button>
          </div>
          
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground">
              <Maximize className="h-3.5 w-3.5" />
            </Button>
            <Button variant="outline" size="sm" className="h-7 gap-1.5 text-[10px] font-medium border-border/50 ml-2">
              <Download className="h-3 w-3" />
              Export
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}