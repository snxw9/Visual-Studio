import { Play, Settings, Menu, Share, Box } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Header() {
  return (
    <header className="flex h-14 items-center justify-between border-b border-border/40 bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-10 shrink-0">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
          <Menu className="h-4 w-4" />
        </Button>
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/20 text-primary">
            <Box className="h-4 w-4" />
          </div>
          <span className="font-semibold tracking-tight text-sm text-foreground">MathStudio</span>
          <span className="rounded-full bg-secondary/10 px-2 py-0.5 text-[10px] font-medium text-secondary">Pro</span>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <div className="hidden sm:flex items-center gap-1 mr-4 text-xs text-muted-foreground font-mono">
          <span>Untitled_Animation_01.js</span>
          <span className="h-1.5 w-1.5 rounded-full bg-yellow-500/80 animate-pulse ml-2" title="Unsaved changes"></span>
        </div>

        <Button variant="outline" size="sm" className="h-8 gap-1.5 text-xs font-medium border-border/50">
          <Share className="h-3.5 w-3.5" />
          Share
        </Button>

        <Button size="sm" className="h-8 gap-1.5 text-xs font-medium bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm">
          <Play className="h-3.5 w-3.5 fill-current" />
          Render
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8 ml-1 text-muted-foreground hover:text-foreground">
              <Settings className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 bg-card border-border/50">
            <DropdownMenuLabel className="text-xs text-muted-foreground font-medium">Render Settings</DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-border/50" />
            <DropdownMenuItem className="justify-between text-sm cursor-pointer">
              Resolution <span className="text-muted-foreground font-mono text-xs">1080p</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="justify-between text-sm cursor-pointer">
              Frame Rate <span className="text-muted-foreground font-mono text-xs">60 fps</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="justify-between text-sm cursor-pointer">
              Quality <span className="text-primary font-medium text-xs">High</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-border/50" />
            <DropdownMenuLabel className="text-xs text-muted-foreground font-medium">Preferences</DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-border/50" />
            <DropdownMenuItem className="justify-between text-sm cursor-pointer">
              Theme <span className="text-muted-foreground text-xs">Dark</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="justify-between text-sm cursor-pointer">
              Keybindings <span className="text-muted-foreground text-xs">VS Code</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}