import { useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { PromptInput } from "@/components/workspace/prompt-input";
import { CodeEditor } from "@/components/workspace/code-editor";
import { VideoOutput } from "@/components/workspace/video-output";
import { AssetLibrary } from "@/components/workspace/asset-library";

export default function Home() {
  const [isAssetLibraryOpen, setIsAssetLibraryOpen] = useState(false);

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-background text-foreground selection:bg-primary/25">
      <Header />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        <main className="flex flex-1 flex-col relative min-w-0">
          <PromptInput />

          <div className="flex flex-1 overflow-hidden p-3 gap-3 min-h-0">
            {/* Code editor panel */}
            <div className="flex-1 flex flex-col min-w-0 rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
              <CodeEditor />
            </div>

            {/* Video output panel */}
            <div className="flex-1 flex flex-col min-w-0 rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
              <VideoOutput />
            </div>
          </div>

          <AssetLibrary
            isOpen={isAssetLibraryOpen}
            onToggle={() => setIsAssetLibraryOpen(p => !p)}
          />
        </main>
      </div>
    </div>
  );
}
