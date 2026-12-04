'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Map as MapIcon } from 'lucide-react';
import type { IValorantMap } from '../landing/supported-maps/IMapsResponse';
import { getMapSiteCount } from '../../lib/valorant-maps';

interface BottomMapSelectorProps {
  currentMap: IValorantMap;
  maps: IValorantMap[];
  onSelectMap: (map: IValorantMap) => void;
}

export function BottomMapSelector({ currentMap, maps, onSelectMap }: BottomMapSelectorProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center">
      {/* Toggle button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="mb-1.5 flex items-center gap-1.5 rounded-lg border border-[#3b3c32] bg-[#22231d] px-3 py-1 text-[10px] font-tactical text-[#b8b3a5] shadow-lg shadow-[#343025]/10 transition-colors hover:border-[#617143] hover:text-[#ece8dc]"
      >
        <MapIcon className="w-3 h-3 text-[#617143]" />
        <span>MAP SELECTOR ({maps.length})</span>
        {isExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
      </button>

      {/* Map Strip */}
      {isExpanded && (
        <div className="flex max-w-[85vw] items-center gap-2 overflow-x-auto rounded-xl border border-[#3b3c32] bg-[#22231d] p-2 shadow-lg shadow-[#343025]/10 scrollbar-none animate-slide-up">
          {maps.map((map) => {
            const isSelected = map.uuid === currentMap.uuid;
            const siteCount = getMapSiteCount(map);

            return (
              <button
                key={map.uuid}
                onClick={() => onSelectMap(map)}
                className={`relative flex-shrink-0 w-24 h-14 rounded-lg overflow-hidden border transition-all group ${
                  isSelected
                    ? 'border-[#617143]'
                    : 'border-[#3b3c32] hover:border-[#525447] opacity-75 hover:opacity-100'
                }`}
              >
                <img
                  src={map.splash || map.displayIcon}
                  alt={map.displayName}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  loading="lazy"
                  onError={(e) => {
                    // Fallback to minimap if splash fails
                    (e.currentTarget as HTMLImageElement).src = map.displayIcon;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-1 left-1.5 right-1.5 flex items-center justify-between">
                  <span className="text-[10px] font-display font-black text-white uppercase tracking-wider truncate">
                    {map.displayName}
                  </span>
                  <span className="text-[8px] font-tactical text-white">
                    {siteCount ? `${siteCount}S` : null}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
