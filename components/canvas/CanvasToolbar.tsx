'use client';

import React from 'react';
import {
  MousePointer,
  Pencil,
  Minus,
  MoveRight,
  Circle as CircleIcon,
  MapPin,
  Type,
  Eraser,
} from 'lucide-react';
import { CanvasTool } from '../../types/canvas';

interface CanvasToolbarProps {
  currentTool: CanvasTool;
  onSelectTool: (tool: CanvasTool) => void;
}

interface ToolDefinition {
  id: CanvasTool;
  label: string;
  hotkey: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}

const TOOLS: ToolDefinition[] = [
  {
    id: 'select',
    label: 'Select & Move',
    hotkey: 'V',
    icon: MousePointer,
    description: 'Select, drag, or delete elements',
  },
  {
    id: 'eraser',
    label: 'Eraser',
    hotkey: 'E',
    icon: Eraser,
    description: 'Click or tap an element to erase it',
  },
  {
    id: 'draw',
    label: 'Freehand Path',
    hotkey: 'D',
    icon: Pencil,
    description: 'Draw freehand tactical movement lines',
  },
  {
    id: 'line',
    label: 'Straight Line',
    hotkey: 'L',
    icon: Minus,
    description: 'Draw clean straight tactical vectors',
  },
  {
    id: 'arrow',
    label: 'Tactical Arrow',
    hotkey: 'A',
    icon: MoveRight,
    description: 'Draw directional pushes and flanks',
  },
  {
    id: 'circle',
    label: 'Filled Circle',
    hotkey: 'C',
    icon: CircleIcon,
    description: 'Draw filled tactical zones',
  },
  {
    id: 'ping',
    label: 'Tactical Ping',
    hotkey: 'P',
    icon: MapPin,
    description: 'Place location markers & target pings',
  },
  {
    id: 'text',
    label: 'Text Annotation',
    hotkey: 'T',
    icon: Type,
    description: 'Add tactical callouts & strategy notes',
  },
];

export function CanvasToolbar({ currentTool, onSelectTool }: CanvasToolbarProps) {
  return (
    <aside className="absolute left-4 top-20 z-30 grid grid-cols-2 content-start items-center gap-1.5 rounded-xl border border-[#3b3c32] bg-[#22231d] p-1.5 shadow-lg shadow-[#343025]/10">
      <div className="col-span-2 w-full border-b border-[#3b3c32] px-1 py-1 text-center text-[10px] font-tactical text-[#b8b3a5]">
        TOOLS
      </div>

      <div className="col-span-2 grid grid-cols-2 gap-1">
        {TOOLS.map((tool) => {
          const Icon = tool.icon;
          const isActive = currentTool === tool.id;

          return (
            <button
              key={tool.id}
              onClick={() => onSelectTool(tool.id)}
              title={`${tool.label} (${tool.hotkey}) - ${tool.description}`}
              className={`relative group w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
                isActive
                  ? 'bg-[#617143] text-white'
                  : 'text-[#b8b3a5] hover:bg-[#2b2c24] hover:text-[#ece8dc]'
              }`}
            >
              <Icon className="w-4 h-4" />

              {/* Floating tooltip on hover */}
              <div className="pointer-events-none absolute left-full z-50 ml-3 flex items-center gap-2 whitespace-nowrap rounded-md border border-[#3b3c32] bg-[#22231d] px-2.5 py-1.5 text-xs font-display text-[#ece8dc] opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                <span className="font-bold">{tool.label}</span>
                <span className="rounded border border-[#3b3c32] bg-[#2b2c24] px-1.5 py-0.5 text-[10px] font-tactical text-[#bac795]">
                  {tool.hotkey}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
