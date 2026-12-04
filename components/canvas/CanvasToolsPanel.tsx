'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { CanvasTool } from '../../types/canvas';
import { CanvasToolbar } from './CanvasToolbar';
import { DrawingSettingsPanel } from './DrawingSettingsPanel';

interface CanvasToolsPanelProps {
  currentTool: CanvasTool;
  onSelectTool: (tool: CanvasTool) => void;
  currentColor: string;
  onSelectColor: (color: string) => void;
  strokeWidth: number;
  onSelectStrokeWidth: (width: number) => void;
}

export function CanvasToolsPanel({
  currentTool,
  onSelectTool,
  currentColor,
  onSelectColor,
  strokeWidth,
  onSelectStrokeWidth,
}: CanvasToolsPanelProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <aside className="absolute left-4 top-20 z-30 w-40 overflow-hidden rounded-xl border border-[#3b3c32] bg-[#22231d] p-2 shadow-lg shadow-[#343025]/10">
      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls="canvas-tools-settings"
        onClick={() => setIsExpanded((expanded) => !expanded)}
        className="flex w-full items-center justify-between border-b border-[#3b3c32] px-1 pb-2 text-[10px] font-tactical text-[#b8b3a5]"
      >
        <span>TOOLS &amp; SETTINGS</span>
        <ChevronDown
          className={`h-3 w-3 transition-transform ${isExpanded ? '' : '-rotate-90'}`}
        />
      </button>
      <div
        id="canvas-tools-settings"
        className={`${isExpanded ? 'flex' : 'hidden'} max-h-[calc(100svh-8rem)] flex-col gap-3 overflow-y-auto pt-2`}
      >
        <CanvasToolbar currentTool={currentTool} onSelectTool={onSelectTool} />
        <DrawingSettingsPanel
          currentColor={currentColor}
          onSelectColor={onSelectColor}
          strokeWidth={strokeWidth}
          onSelectStrokeWidth={onSelectStrokeWidth}
        />
      </div>
    </aside>
  );
}
