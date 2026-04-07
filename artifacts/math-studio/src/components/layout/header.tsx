import { Play, Settings, Share, Sun, Moon, Zap, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "@/App";

export function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="flex h-14 items-center justify-between border-b border-border bg-background px-4 z-10 shrink-0">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <Flame className="h-4 w-4" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-bold text-sm text-foreground tracking-tight">MathStudio</span>
            <span className="text-[10px] text-muted-foreground">Animation Lab</span>
          </div>
        </div>
      </div>

      <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground font-mono bg-muted/60 rounded-lg px-3 py-1.5 border border-border/60">
        <div className="h-1.5 w-1.5 rounded-full bg-orange-400 animate-pulse" />
        <span>torus_knot_01.js</span>
        <span className="text-muted-foreground/40">— unsaved</span>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-muted-foreground hover:text-foreground rounded-lg"
          onClick={toggleTheme}
          data-testid="button-theme-toggle"
          title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>

        <Button
          variant="outline"
          size="sm"
          className="h-8 gap-1.5 text-xs font-medium rounded-lg"
          data-testid="button-share"
        >
          <Share className="h-3.5 w-3.5" />
          Share
        </Button>

        <Button
          size="sm"
          className="h-8 gap-1.5 text-xs font-semibold rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm glow-orange"
          data-testid="button-render"
        >
          <Play className="h-3.5 w-3.5 fill-current" />
          Render
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-foreground rounded-lg"
              data-testid="button-settings"
            >
              <Settings className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-60 rounded-xl border-border bg-popover shadow-lg">
            <DropdownMenuLabel className="text-xs text-muted-foreground font-semibold uppercase tracking-wider pt-3 pb-1">
              Render Settings
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="justify-between text-sm cursor-pointer rounded-lg my-0.5" data-testid="dropdown-resolution">
              Resolution
              <span className="text-muted-foreground font-mono text-xs bg-muted px-2 py-0.5 rounded-md">1080p</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="justify-between text-sm cursor-pointer rounded-lg my-0.5" data-testid="dropdown-framerate">
              Frame Rate
              <span className="text-muted-foreground font-mono text-xs bg-muted px-2 py-0.5 rounded-md">60 fps</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="justify-between text-sm cursor-pointer rounded-lg my-0.5" data-testid="dropdown-quality">
              Quality
              <span className="text-primary font-semibold text-xs flex items-center gap-1">
                <Zap className="h-3 w-3" /> High
              </span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuLabel className="text-xs text-muted-foreground font-semibold uppercase tracking-wider pt-2 pb-1">
              Export Format
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="justify-between text-sm cursor-pointer rounded-lg my-0.5" data-testid="dropdown-format">
              Format
              <span className="text-muted-foreground text-xs bg-muted px-2 py-0.5 rounded-md">MP4</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="justify-between text-sm cursor-pointer rounded-lg my-0.5" data-testid="dropdown-keybindings">
              Keybindings
              <span className="text-muted-foreground text-xs bg-muted px-2 py-0.5 rounded-md">VS Code</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
