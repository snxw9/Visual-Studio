import Editor from "@monaco-editor/react";
import { Terminal, Code2 } from "lucide-react";

const INITIAL_CODE = `// MathStudio Animation Code
import { Scene, TorusKnot, Camera, Color } from '@mathstudio/core';

export default function animate() {
  const scene = new Scene({ background: Color.parse('#0a0a0f') });
  
  const camera = new Camera({ 
    position: [0, 0, 10], 
    fov: 45 
  });
  
  // Create parametric torus knot
  const knot = new TorusKnot({
    p: 3,
    q: 2,
    radius: 2,
    tube: 0.6,
    tubularSegments: 128,
    radialSegments: 16,
    color: Color.parse('#00d2ff'),
    wireframe: true
  });
  
  scene.add(knot);
  
  // Animation loop
  scene.onUpdate((time) => {
    knot.rotation.x = time * 0.5;
    knot.rotation.y = time * 0.2;
    knot.scale.setScalar(1 + Math.sin(time * 2) * 0.1);
  });
  
  return { scene, camera };
}
`;

export function CodeEditor() {
  return (
    <div className="flex flex-col h-full w-full relative">
      <div className="flex items-center justify-between h-9 px-3 border-b border-border/40 bg-card shrink-0">
        <div className="flex items-center gap-2 text-xs font-medium text-foreground/80">
          <Code2 className="h-3.5 w-3.5 text-primary/70" />
          <span>Editor</span>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-mono">
          <span>JavaScript</span>
        </div>
      </div>
      
      <div className="flex-1 relative w-full bg-[#1e1e1e]">
        <Editor
          height="100%"
          defaultLanguage="javascript"
          defaultValue={INITIAL_CODE}
          theme="vs-dark"
          options={{
            minimap: { enabled: false },
            fontSize: 13,
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            lineHeight: 1.6,
            padding: { top: 16 },
            scrollBeyondLastLine: false,
            smoothScrolling: true,
            cursorBlinking: "smooth",
            renderLineHighlight: "all",
          }}
        />
      </div>
      
      {/* Console output mock */}
      <div className="h-32 border-t border-border/40 bg-background/50 flex flex-col shrink-0">
        <div className="flex items-center h-7 px-3 border-b border-border/40 bg-muted/20">
          <div className="flex items-center gap-1.5 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
            <Terminal className="h-3 w-3" />
            Console
          </div>
        </div>
        <div className="p-2 overflow-auto font-mono text-[11px] text-muted-foreground/80 space-y-1">
          <div className="text-primary/70">MathStudio Engine v2.4.1 ready.</div>
          <div>Compiling animation...</div>
          <div className="text-green-500/80">Success! Compiled in 42ms.</div>
        </div>
      </div>
    </div>
  );
}