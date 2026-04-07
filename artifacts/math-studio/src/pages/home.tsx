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
    <div className="flex h-screen w-full flex-col overflow-hidden bg-background text-foreground selection:bg-primary/30">
      <Header />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        
        <main className="flex flex-1 flex-col relative min-w-0">
          <PromptInput />
          
          <div className="flex flex-1 h-full overflow-hidden p-2 gap-2">
            <div className="flex-1 flex flex-col min-w-0 rounded-lg border border-border/50 bg-card overflow-hidden shadow-sm">
              <CodeEditor />
            </div>
            
            <div className="flex-1 flex flex-col min-w-0 rounded-lg border border-border/50 bg-card overflow-hidden shadow-sm relative">
              <VideoOutput />
            </div>
          </div>
          
          <AssetLibrary isOpen={isAssetLibraryOpen} onToggle={() => setIsAssetLibraryOpen(!isAssetLibraryOpen)} />
        </main>
      </div>
    </div>
  );
}