'use client';

import React, { useEffect } from 'react';
import { Mic, MicOff, Headphones, VolumeX, Radio, Volume2 } from 'lucide-react';

interface VoiceControlsProps {
  isMicEnabled: boolean;
  isMuted: boolean;
  isDeafened: boolean;
  isSpeakingLocally: boolean;
  micError: string | null;
  audioPlaybackBlocked: boolean;
  onEnableAudio: () => void;
  onEnableMic: () => void;
  onToggleMute: () => void;
  onToggleDeafen: () => void;
}

export function VoiceControls({
  isMicEnabled,
  isMuted,
  isDeafened,
  isSpeakingLocally,
  micError,
  audioPlaybackBlocked,
  onEnableAudio,
  onEnableMic,
  onToggleMute,
  onToggleDeafen,
}: VoiceControlsProps) {
  // Keyboard shortcut: Press 'M' to toggle mute (when not focused in inputs)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }

      if (e.key === 'm' || e.key === 'M') {
        if (isMicEnabled) {
          e.preventDefault();
          onToggleMute();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMicEnabled, onToggleMute]);

  if (!isMicEnabled) {
    return (
      <div className="flex items-center gap-2">
        <button
          onClick={onEnableMic}
          title="Join Tactical Voice Comms and enable incoming audio"
          className="flex items-center gap-1.5 rounded-lg border border-[#617143]/25 bg-[#617143]/10 px-3 py-1.5 text-xs font-display font-medium text-[#bac795] transition-colors hover:bg-[#617143] hover:text-white"
        >
          <Radio className="w-3.5 h-3.5" />
          <span>JOIN VOICE</span>
        </button>
        {micError && (
          <span className="text-[10px] font-tactical text-[#FF4655] hidden lg:inline truncate max-w-[150px]" title={micError}>
            ⚠️ {micError}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1.5 rounded-lg border border-[#3b3c32] bg-[#22231d] p-1 shadow-sm">
      {audioPlaybackBlocked && (
        <button
          onClick={onEnableAudio}
          title="Enable incoming voice audio"
          className="flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-display font-medium text-[#b8b3a5] hover:bg-[#2b2c24]"
        >
          <Volume2 className="w-3.5 h-3.5" />
          <span className="text-[10px] font-tactical">ENABLE AUDIO</span>
        </button>
      )}

      {/* Microphone Mute / Unmute Button */}
      <button
        onClick={onToggleMute}
        title={isMuted ? 'Unmute Microphone (M)' : 'Mute Microphone (M)'}
        className={`relative flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-display font-medium transition-colors ${
          isMuted
            ? 'bg-[#a63f31]/[0.06] text-[#8c352b] border border-[#a63f31]/25'
            : isSpeakingLocally
            ? 'bg-green-500/10 text-green-300 border border-green-500/25'
            : 'bg-[#191a15] text-[#ece8dc] border border-[#3b3c32] hover:border-[#525447]'
        }`}
      >
        {isMuted ? (
          <MicOff className="w-3.5 h-3.5" />
        ) : (
          <Mic className={`w-3.5 h-3.5 ${isSpeakingLocally ? 'text-green-400 scale-110' : ''}`} />
        )}
        <span className="text-[10px] font-tactical">
          {isMuted ? 'MUTED' : isSpeakingLocally ? 'TALKING' : 'VOICE ON'}
        </span>
      </button>

      {/* Deafen / Undeafen Button */}
      <button
        onClick={onToggleDeafen}
        title={isDeafened ? 'Undeafen Voice' : 'Deafen (Mute incoming teammates)'}
        className={`p-1.5 rounded transition-colors ${
          isDeafened
            ? 'bg-[#a63f31]/[0.06] text-[#8c352b] border border-[#a63f31]/25'
            : 'text-[#b8b3a5] hover:text-[#ece8dc] hover:bg-[#2b2c24]'
        }`}
      >
        {isDeafened ? <VolumeX className="w-3.5 h-3.5" /> : <Headphones className="w-3.5 h-3.5" />}
      </button>
    </div>
  );
}
