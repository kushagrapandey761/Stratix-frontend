'use client';

import React from 'react';
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Undo2,
  Redo2,
  Trash2,
} from 'lucide-react';

interface CanvasControlsProps {
  zoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onClear: () => void;
  elementsCount: number;
}

export function CanvasControls({
  zoom,
  onZoomIn,
  onZoomOut,
  onResetZoom,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onClear,
  elementsCount,
}: CanvasControlsProps) {
  const handleClearWithConfirm = () => {
    if (elementsCount === 0) return;
    if (window.confirm('Clear all tactical drawings from this map?')) {
      onClear();
    }
  };

  return (
    <div className="absolute top-4 left-20 z-30 flex items-center gap-2">
      {/* Undo / Redo group */}
      <div className="flex items-center rounded-lg border border-[#3b3c32] bg-[#22231d] p-1 shadow-lg shadow-[#343025]/10">
        <button
          onClick={onUndo}
          disabled={!canUndo}
          title="Undo (Ctrl+Z)"
          className="rounded p-1.5 text-[#b8b3a5] transition-colors hover:bg-[#2b2c24] hover:text-[#ece8dc] disabled:pointer-events-none disabled:opacity-30"
        >
          <Undo2 className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={onRedo}
          disabled={!canRedo}
          title="Redo (Ctrl+Shift+Z)"
          className="rounded p-1.5 text-[#b8b3a5] transition-colors hover:bg-[#2b2c24] hover:text-[#ece8dc] disabled:pointer-events-none disabled:opacity-30"
        >
          <Redo2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Zoom controls */}
      <div className="flex items-center gap-1 rounded-lg border border-[#3b3c32] bg-[#22231d] p-1 shadow-lg shadow-[#343025]/10">
        <button
          onClick={onZoomOut}
          title="Zoom Out"
          className="rounded p-1.5 text-[#b8b3a5] transition-colors hover:bg-[#2b2c24] hover:text-[#ece8dc]"
        >
          <ZoomOut className="w-3.5 h-3.5" />
        </button>
        <span className="min-w-[42px] select-none px-1 text-center text-[11px] font-tactical text-[#ece8dc]">
          {Math.round(zoom * 100)}%
        </span>
        <button
          onClick={onZoomIn}
          title="Zoom In"
          className="rounded p-1.5 text-[#b8b3a5] transition-colors hover:bg-[#2b2c24] hover:text-[#ece8dc]"
        >
          <ZoomIn className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={onResetZoom}
          title="Reset View (1:1)"
          className="ml-0.5 rounded border-l border-[#3b3c32] p-1.5 text-[#b8b3a5] transition-colors hover:bg-[#2b2c24] hover:text-[#ece8dc]"
        >
          <Maximize2 className="w-3 h-3" />
        </button>
      </div>

      {/* Clear canvas */}
      <button
        onClick={handleClearWithConfirm}
        disabled={elementsCount === 0}
        title="Clear All Drawings"
        className="flex items-center gap-1.5 rounded-lg border border-[#3b3c32] bg-[#22231d] px-2.5 py-1.5 text-xs font-display font-medium text-[#b8b3a5] shadow-lg shadow-[#343025]/10 transition-colors hover:border-[#617143] hover:text-[#bac795] disabled:pointer-events-none disabled:opacity-30"
      >
        <Trash2 className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Clear</span>
      </button>

      {/* Quick shortcuts helper pill */}
      <div className="hidden lg:flex items-center gap-2 rounded-lg border border-[#3b3c32] bg-[#22231d] px-2.5 py-1 text-[10px] font-tactical text-[#b8b3a5] shadow-lg shadow-[#343025]/10">
        <span>HINTS:</span>
        <span className="text-[#ece8dc]">Space + Drag</span> to Pan
        <span className="text-slate-500">•</span>
        <span className="text-[#ece8dc]">Wheel</span> to Zoom
        <span className="text-slate-500">•</span>
        <span className="text-[#ece8dc]">V</span> Select
        <span className="text-slate-500">•</span>
        <span className="text-[#ece8dc]">Del</span> Remove
      </div>
    </div>
  );
}
