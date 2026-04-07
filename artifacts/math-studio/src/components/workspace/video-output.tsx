import { useState } from "react";
import { Play, Pause, SkipBack, SkipForward, Maximize, Download, MonitorPlay } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";

export function VideoOutput() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="flex flex-col h-full w-full relative">
      <div className="flex items-center justify-between h-10 px-3 border-b border-border bg-card shrink-0 rounded-t-xl">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground/80">
          <MonitorPlay className="h-3.5 w-3.5 text-primary" />
          <span>Preview</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Badge className="h-5 px-2 text-[10px] font-mono bg-muted text-muted-foreground border-0 rounded-lg">
            1080p
          </Badge>
          <Badge className="h-5 px-2 text-[10px] font-mono bg-primary/15 text-primary border-0 rounded-lg font-semibold">
            60 FPS
          </Badge>
        </div>
      </div>

      {/* Preview viewport */}
      <div className="flex-1 bg-[#080808] relative flex items-center justify-center overflow-hidden">
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: "linear-gradient(rgba(249,115,22,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.05) 1px, transparent 1px)",
            backgroundSize: "40px 40px"
          }}
        />

        {/* Animated shape */}
        <div className="relative flex items-center justify-center w-48 h-48">
          <div
            className="absolute w-48 h-48 rounded-full border border-orange-500/30"
            style={{ animation: "spin 18s linear infinite" }}
          />
          <div
            className="absolute w-36 h-36 rounded-full border border-orange-400/20"
            style={{ transform: "scaleY(0.5)", animation: "spin 12s linear infinite reverse" }}
          />
          <div
            className="absolute w-24 h-24 rounded-full border border-orange-300/20"
            style={{ transform: "scaleY(0.5) rotate(45deg)", animation: "spin 8s linear infinite" }}
          />
          <div className="absolute w-16 h-16 bg-orange-500/20 blur-2xl rounded-full" />
          <div className="absolute w-8 h-8 bg-orange-400/60 blur-md rounded-full" />
          <div className="absolute w-3 h-3 bg-orange-400 rounded-full shadow-lg"
            style={{ boxShadow: "0 0 12px 4px rgba(249,115,22,0.6)" }}
          />
        </div>

        {/* Timecode */}
        <div className="absolute top-3 right-3 font-mono text-[10px] text-white/50 bg-black/60 px-2.5 py-1 rounded-lg backdrop-blur-sm border border-white/10">
          00:00:12:45
        </div>

        {/* Not rendering pill */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 text-[10px] text-orange-400/80 bg-black/60 px-2.5 py-1 rounded-lg backdrop-blur-sm border border-orange-500/20">
          <div className="h-1.5 w-1.5 rounded-full bg-orange-400 animate-pulse" />
          Preview
        </div>
      </div>

      {/* Playback controls */}
      <div className="border-t border-border bg-card shrink-0 px-3 py-2.5 flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-muted-foreground w-7 text-right tabular-nums">0:12</span>
          <Slider
            defaultValue={[20]}
            max={100}
            step={1}
            className="flex-1"
            data-testid="slider-timeline"
          />
          <span className="text-[10px] font-mono text-muted-foreground w-7 tabular-nums">1:00</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 rounded-lg text-muted-foreground hover:text-foreground"
              data-testid="button-skip-back"
            >
              <SkipBack className="h-3.5 w-3.5" />
            </Button>
            <Button
              size="icon"
              className="h-8 w-8 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm"
              onClick={() => setPlaying(p => !p)}
              data-testid="button-play-pause"
            >
              {playing
                ? <Pause className="h-3.5 w-3.5 fill-current" />
                : <Play className="h-3.5 w-3.5 fill-current" />
              }
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 rounded-lg text-muted-foreground hover:text-foreground"
              data-testid="button-skip-forward"
            >
              <SkipForward className="h-3.5 w-3.5" />
            </Button>
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 rounded-lg text-muted-foreground hover:text-foreground"
              data-testid="button-fullscreen"
            >
              <Maximize className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-7 gap-1.5 text-[11px] font-semibold rounded-lg"
              data-testid="button-export"
            >
              <Download className="h-3 w-3" />
              Export
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
