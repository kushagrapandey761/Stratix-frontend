'use client';

import Image from 'next/image';
import { Sparkles } from 'lucide-react';
import type { IValorantAgentAbility } from '@/lib/valorant-agents';

interface AgentAbilityPickerProps {
  abilities: IValorantAgentAbility[];
  isConnected: boolean;
  onSelect: (ability: IValorantAgentAbility) => void;
}

export function AgentAbilityPicker({
  abilities,
  isConnected,
  onSelect,
}: AgentAbilityPickerProps) {
  const selectableAbilities = abilities.filter((ability) => ability.slot !== 'Passive');

  if (selectableAbilities.length === 0) {
    return <p className="text-[10px] text-[#9298A5]">No abilities available for this agent.</p>;
  }

  return (
    <div className="grid grid-cols-2 gap-1.5">
      {selectableAbilities.map((ability) => (
        <button
          key={`${ability.slot}-${ability.displayName}`}
          type="button"
          onClick={() => onSelect(ability)}
          disabled={!isConnected}
          aria-label={`Place ${ability.displayName} ping`}
          title={ability.description || ability.displayName}
          className="flex min-w-0 items-center gap-2 rounded-md border border-[#3b3c32] bg-[#22231d] p-2 text-left transition-colors hover:border-[#617143] hover:bg-[#2b2c24] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center overflow-hidden rounded border border-[#3b3c32] bg-[#191a15]">
            {ability.displayIcon ? (
              <Image
                src={ability.displayIcon}
                alt=""
                width={32}
                height={32}
                className="h-full w-full object-contain"
              />
            ) : (
              <Sparkles className="h-4 w-4 text-[#bac795]" />
            )}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[10px] font-medium text-[#ece8dc]">
              {ability.displayName}
            </span>
            <span className="block truncate text-[8px] font-tactical text-[#9298A5]">
              {ability.slot}
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}
