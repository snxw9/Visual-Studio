import { useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { PromptInput } from "@/components/workspace/prompt-input";
import { CodeEditor } from "@/components/workspace/code-editor";
import { VideoOutput } from "@/components/workspace/video-output";
import { AssetLibrary } from "@/components/workspace/asset-library";
import { ApiSettings } from "@/components/workspace/api-settings";
import { Sparkles, Code2 } from "lucide-react";

export type Resolution  = "360p" | "720p" | "1080p" | "2k" | "4k";
export type FrameRate   = "24fps" | "30fps" | "60fps" | "120fps";
export type Format      = "mp4" | "mkv" | "gif" | "webm";
export type AspectRatio = "16:9" | "9:16" | "1:1" | "4:3" | "21:9";

type LeftPanel = "prompt" | "editor";

export interface RenderSettings {
  resolution:  Resolution;
  frameRate:   FrameRate;
  format:      Format;
  aspectRatio: AspectRatio;
  setResolution:  (v: Resolution)  => void;
  setFrameRate:   (v: FrameRate)   => void;
  setFormat:      (v: Format)      => void;
  setAspectRatio: (v: AspectRatio) => void;
}

export default function Home() {
  const [isAssetLibraryOpen, setIsAssetLibraryOpen] = useState(false);
  const [isApiSettingsOpen, setIsApiSettingsOpen]   = useState(false);
  const [leftPanel, setLeftPanel] = useState<LeftPanel>("prompt");

  const [resolution,  setResolution]  = useState<Resolution>("1080p");
  const [frameRate,   setFrameRate]   = useState<FrameRate>("30fps");
  const [format,      setFormat]      = useState<Format>("mp4");
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>("16:9");

  const engineOnline = true;

  const settings: RenderSettings = {
    resolution, frameRate, format, aspectRatio,
    setResolution, setFrameRate, setFormat, setAspectRatio,
  };

  const handlePromptSubmit = (_prompt: string) => {
    setLeftPanel("editor");
  };

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-background text-foreground selection:bg-primary/25">
      <Header settings={settings} engineOnline={engineOnline} />

      <div className="flex flex-1 overflow-hidden min-h-0">
        <Sidebar />

        <main className="flex flex-1 flex-col relative min-w-0 min-h-0">
          <div className="flex flex-1 overflow-hidden p-3 gap-3 min-h-0">

            {/* Left panel — Prompt or Editor */}
            <div className="flex-1 flex flex-col min-w-0 rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
              <div className="flex items-center gap-1 px-3 pt-2.5 pb-0 shrink-0 border-b border-border">
                <button
                  onClick={() => setLeftPanel("prompt")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-t-lg border-b-2 transition-colors mb-[-1px] ${
                    leftPanel === "prompt"
                      ? "border-primary text-primary bg-primary/5"
                      : "border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/40"
                  }`}
                  data-testid="tab-prompt"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Prompt
                </button>
                <button
                  onClick={() => setLeftPanel("editor")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-t-lg border-b-2 transition-colors mb-[-1px] ${
                    leftPanel === "editor"
                      ? "border-primary text-primary bg-primary/5"
                      : "border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/40"
                  }`}
                  data-testid="tab-editor"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  Editor
                </button>
              </div>

              <div className="flex-1 overflow-hidden">
                {leftPanel === "prompt" ? (
                  <PromptInput onSubmit={handlePromptSubmit} />
                ) : (
                  <CodeEditor />
                )}
              </div>
            </div>

            {/* Right panel — Video output */}
            <div className="flex-1 flex flex-col min-w-0 rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
              <VideoOutput resolution={resolution} frameRate={frameRate} aspectRatio={aspectRatio} />
            </div>
          </div>

          {/* Bottom panels */}
          <ApiSettings
            isOpen={isApiSettingsOpen}
            onToggle={() => {
              setIsApiSettingsOpen(p => !p);
              if (isAssetLibraryOpen) setIsAssetLibraryOpen(false);
            }}
            engineOnline={engineOnline}
          />
          <AssetLibrary
            isOpen={isAssetLibraryOpen}
            onToggle={() => {
              setIsAssetLibraryOpen(p => !p);
              if (isApiSettingsOpen) setIsApiSettingsOpen(false);
            }}
          />
        </main>
      </div>
    </div>
  );
}
