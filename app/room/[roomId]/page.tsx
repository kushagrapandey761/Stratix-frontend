'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import {
  Check,
  Copy,
  Crown,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Users,
  Wifi,
  WifiOff,
  Mic,
  MicOff,
  Volume2,
} from 'lucide-react';
import { getSocket, Room, RoomMember } from '../../../lib/socket';
import { CallsignPrompt } from '@/components/room/callsign-prompt';
import { AgentPicker } from '@/components/room/AgentPicker';
import { AgentAbilityPicker } from '@/components/room/AgentAbilityPicker';
import { RoomError } from '@/components/room/room-error';
import { CanvasWrapper } from '@/components/canvas/CanvasWrapper';
import { useVoiceChat } from '@/hooks/useVoiceChat';
import { VoiceControls } from '@/components/room/VoiceControls';
import { BrandLogo } from '@/components/ui/brand-logo';
import { fetchCompetitiveMaps } from '@/lib/valorant-maps';
import { fetchPlayableAgents } from '@/lib/valorant-agents';
import type { IValorantMap } from '@/components/landing/supported-maps/IMapsResponse';
import type { IValorantAgent, IValorantAgentAbility } from '@/lib/valorant-agents';

const CALLSIGN_UPDATED_EVENT = 'stratix_callsign_updated';

function subscribeToCallsign(callback: () => void) {
  window.addEventListener(CALLSIGN_UPDATED_EVENT, callback);
  return () => window.removeEventListener(CALLSIGN_UPDATED_EVENT, callback);
}

function getSavedCallsign() {
  const savedName = sessionStorage.getItem('stratix_callsign')?.trim() || '';
  return savedName.toLowerCase() === 'tacticaloperator' ? '' : savedName;
}

export default function RoomPage() {
  const router = useRouter();
  const params = useParams();
  const rawRoomId = (params?.roomId as string) || '';
  const roomId = rawRoomId.toUpperCase();

  const [room, setRoom] = useState<Room | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [socketId, setSocketId] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [activityLogs, setActivityLogs] = useState<string[]>([]);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [maps, setMaps] = useState<IValorantMap[]>([]);
  const [agents, setAgents] = useState<IValorantAgent[]>([]);
  const [agentLoadError, setAgentLoadError] = useState<string | null>(null);
  const [agentSelectionError, setAgentSelectionError] = useState<string | null>(null);
  const [abilityPingError, setAbilityPingError] = useState<string | null>(null);
  const lastMapPointer = useRef<{ x: number; y: number } | null>(null);
  const userName = useSyncExternalStore(subscribeToCallsign, getSavedCallsign, () => null);
  const [callsignInput, setCallsignInput] = useState('');
  const [callsignError, setCallsignError] = useState('');
  const roomRef = useRef(room);
  const agentsRef = useRef(agents);

  function addLog(msg: string) {
    const time = new Date().toLocaleTimeString();
    setActivityLogs((prev) => [`[${time}] ${msg}`, ...prev.slice(0, 20)]);
  }

  // Voice Chat Hook (WebRTC Mesh + VAD Audio Meter)
  const voice = useVoiceChat(roomId, socketId);

  useEffect(() => {
    roomRef.current = room;
  }, [room]);

  useEffect(() => {
    agentsRef.current = agents;
  }, [agents]);

  // Selected map resolution
  const savedMapId = room?.mapId?.toLowerCase();
  const activeMap =
    maps.find(
      (map) =>
        map.uuid.toLowerCase() === savedMapId ||
        map.displayName.toLowerCase() === savedMapId ||
        map.displayName.toLowerCase().replace(/[^a-z0-9]/g, '') ===
          savedMapId?.replace(/[^a-z0-9]/g, '')
    ) ?? maps[0];
  const currentRoomMember = room?.members.find((member) => member.id === socketId);
  const currentAgent = agents.find(
    (agent) =>
      agent.uuid === currentRoomMember?.agent ||
      agent.displayName.toLowerCase() === currentRoomMember?.agent?.toLowerCase()
  );

  useEffect(() => {
    let active = true;
    void fetchCompetitiveMaps()
      .then((loadedMaps) => {
        if (active) setMaps(loadedMaps);
      })
      .catch((fetchError: unknown) => {
        if (active) {
          setError(
            fetchError instanceof Error ? fetchError.message : 'Unable to load Valorant maps.'
          );
        }
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    void fetchPlayableAgents()
      .then((loadedAgents) => {
        if (active) setAgents(loadedAgents);
      })
      .catch((fetchError: unknown) => {
        if (active) {
          setAgentLoadError(
            fetchError instanceof Error ? fetchError.message : 'Unable to load Valorant agents.'
          );
        }
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!roomId || !userName) return;

    const socket = getSocket();

    const onConnect = () => {
      setIsConnected(true);
      setSocketId(socket.id || '');
      addLog('Secure socket channel established with STRATIX command.');

      socket.emit('join_room', { roomId, userName }, (res) => {
        if (res.success && res.room) {
          setRoom(res.room);
          addLog(`Successfully joined room [${res.room.id}] - ${res.room.name}`);
        } else {
          setError(res.error || 'Failed to connect to tactical room.');
        }
      });
    };

    const onDisconnect = () => {
      setIsConnected(false);
      addLog('Lost connection to tactical command server. Attempting reconnect...');
    };

    const onUserJoined = (data: { member: RoomMember; membersCount: number }) => {
      setRoom((prev) => {
        if (!prev) return prev;
        const exists = prev.members.some((m) => m.id === data.member.id);
        if (exists) return prev;
        return {
          ...prev,
          members: [...prev.members, data.member],
        };
      });
      addLog(`[+] ${data.member.name} entered the room.`);
    };

    const onMapSelected = (data: { mapId: string }) => {
      setRoom((prev) => (prev ? { ...prev, mapId: data.mapId } : prev));
      addLog(`[>] Map switched to: ${data.mapId.toUpperCase()}`);
    };

    const onAgentSelected = (data: { userId: string; agentId: string | null }) => {
      setRoom((prev) =>
        prev
          ? {
              ...prev,
              members: prev.members.map((member) =>
                member.id === data.userId
                  ? { ...member, agent: data.agentId || undefined }
                  : member
              ),
            }
          : prev
      );
      if (data.userId !== socket.id) {
        const agent = agentsRef.current.find((item) => item.uuid === data.agentId);
        const member = roomRef.current?.members.find((item) => item.id === data.userId);
        addLog(
          data.agentId
            ? `[>] ${member?.name || 'An operator'} selected ${agent?.displayName || 'an agent'}.`
            : `[>] ${member?.name || 'An operator'} cleared their agent selection.`
        );
      }
    };

    const onHostChanged = (data: { newHostId: string }) => {
      setRoom((prev) =>
        prev
          ? {
              ...prev,
              hostId: data.newHostId,
              members: prev.members.map((m) => ({
                ...m,
                role: m.id === data.newHostId ? 'leader' : 'member',
              })),
            }
          : prev
      );
      addLog(`[*] Tactical leadership transferred.`);
    };

    const onUserLeft = (data: { memberId: string; memberName: string; membersCount: number }) => {
      setRoom((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          members: prev.members.filter((m) => m.id !== data.memberId),
        };
      });
      addLog(`[-] ${data.memberName} disconnected from the room.`);
    };

    const onErrorMessage = (msg: string) => {
      setError(msg);
      addLog(`[!] Error: ${msg}`);
    };

    // Attach listeners
    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('user_joined', onUserJoined);
    socket.on('select_map', onMapSelected);
    socket.on('select_agent', onAgentSelected);
    socket.on('user_left', onUserLeft);
    socket.on('error_message', onErrorMessage);
    socket.on('host_changed', onHostChanged);

    if (socket.connected) {
      onConnect();
    } else {
      socket.connect();
    }

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('user_joined', onUserJoined);
      socket.off('select_map', onMapSelected);
      socket.off('select_agent', onAgentSelected);
      socket.off('user_left', onUserLeft);
      socket.off('error_message', onErrorMessage);
      socket.off('host_changed', onHostChanged);
    };
  }, [roomId, userName]);

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleLeave = () => {
    const socket = getSocket();
    socket.emit('leave_room', { roomId });
    router.push('/');
  };

  const handleSelectMap = (map: IValorantMap) => {
    const socket = getSocket();
    socket.emit('select_map', { roomId, mapId: map.uuid });
    setRoom((prev) => (prev ? { ...prev, mapId: map.uuid } : prev));
    addLog(`[>] Map switched to: ${map.displayName.toUpperCase()}`);
  };

  const handleSelectAgent = (agentId: string) => {
    if (!isConnected) return;

    const selectedAgentId = agentId || null;
    const selectedAgent = agents.find((agent) => agent.uuid === selectedAgentId);
    const position = lastMapPointer.current ?? { x: 500, y: 500 };
    setAgentSelectionError(null);
    const socket = getSocket();
    const timeoutId = window.setTimeout(() => {
      setAgentSelectionError('The room server did not confirm your selection. Please try again.');
    }, 5000);

    socket.emit(
      'select_agent',
      {
        roomId,
        agentId: selectedAgentId,
        agentIcon: selectedAgent?.displayIcon ?? null,
        x: position.x,
        y: position.y,
      },
      (response) => {
      window.clearTimeout(timeoutId);
      if (!response.success) {
        setAgentSelectionError(response.error || 'Unable to select that agent.');
        return;
      }

      addLog(
        `[>] You ${selectedAgent ? `selected ${selectedAgent.displayName}` : 'cleared your agent selection'}.`
      );
      }
    );
  };

  const handleSelectAgentAbility = (ability: IValorantAgentAbility) => {
    if (!isConnected || !currentAgent) return;

    const position = lastMapPointer.current ?? { x: 500, y: 500 };
    setAbilityPingError(null);
    const socket = getSocket();
    const timeoutId = window.setTimeout(() => {
      setAbilityPingError('The room server did not confirm the ability ping. Please try again.');
    }, 5000);

    socket.emit(
      'select_agent_ability',
      {
        roomId,
        agentId: currentAgent.uuid,
        abilitySlot: ability.slot,
        abilityName: ability.displayName,
        abilityIcon: ability.displayIcon,
        x: position.x,
        y: position.y,
      },
      (response) => {
        window.clearTimeout(timeoutId);
        if (!response.success) {
          setAbilityPingError(response.error || 'Unable to place that ability ping.');
          return;
        }

        setAbilityPingError(null);
        addLog(`[>] You pinged ${ability.displayName} on the map.`);
      }
    );
  };

  const handleCallsignSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const callsign = callsignInput.trim();
    if (!callsign) {
      setCallsignError('Enter a callsign before joining the room.');
      return;
    }

    sessionStorage.setItem('stratix_callsign', callsign);
    window.dispatchEvent(new Event(CALLSIGN_UPDATED_EVENT));
    setCallsignError('');
  };

  if (error) {
    return <RoomError message={error} />;
  }

  if (userName === null) {
    return (
      <div className="min-h-screen bg-[#191a15] flex items-center justify-center p-4 text-sm font-tactical text-[#b8b3a5]">
        VERIFYING CALLSIGN...
      </div>
    );
  }

  if (!userName) {
    return (
      <CallsignPrompt
        callsign={callsignInput}
        error={callsignError}
        onCallsignChange={(callsign) => {
          setCallsignInput(callsign);
          setCallsignError('');
        }}
        onSubmit={handleCallsignSubmit}
      />
    );
  }

  return (
    <div className="h-screen w-screen bg-[#191a15] text-[#ece8dc] flex flex-col font-body overflow-hidden">
      {/* Top Tactical Bar */}
      <header className="h-14 border-b border-[#3b3c32] bg-[#22231d] px-5 flex items-center justify-between z-20 flex-shrink-0">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2">
            <BrandLogo size={28} />
          </Link>

          <div className="h-4 w-px bg-[#3b3c32]" />

          <div className="flex items-center gap-3">
            <span className="text-sm font-display font-medium text-[#ece8dc] truncate max-w-[200px] sm:max-w-xs">
              {room?.name || 'INITIALIZING ROOM...'}
            </span>
            <span className="text-[10px] font-tactical px-2 py-0.5 rounded bg-[#617143]/10 border border-[#617143]/25 text-[#bac795]">
              {activeMap?.displayName ?? 'LOADING MAPS...'}
            </span>
          </div>
        </div>

        {/* Center: Real-time Status */}
        <div className="hidden md:flex items-center gap-3">
          <div
            className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-tactical border ${
              isConnected
                ? 'bg-green-500/10 border-green-500/30 text-green-400'
                : 'bg-[#a63f31]/[0.06] border-[#a63f31]/25 text-[#8c352b]'
            }`}
          >
            {isConnected ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
            <span>{isConnected ? 'TACTICAL LINK ACTIVE' : 'CONNECTING...'}</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#2b2c24] border border-[#3b3c32] text-xs font-tactical text-[#b8b3a5]">
            <Users className="w-3.5 h-3.5 text-[#b8b3a5]" />
            <span>
              {room?.members.length || 1} / {room?.maxParticipants || 5} OPERATORS
            </span>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Tactical Voice Comms Controls */}
          <VoiceControls
            isMicEnabled={voice.isMicEnabled}
            isMuted={voice.isMuted}
            isDeafened={voice.isDeafened}
            isSpeakingLocally={voice.isSpeakingLocally}
            micError={voice.micError}
            audioPlaybackBlocked={voice.audioPlaybackBlocked}
            onEnableAudio={voice.enableRemoteAudio}
            onEnableMic={voice.enableMicrophone}
            onToggleMute={voice.toggleMute}
            onToggleDeafen={voice.toggleDeafen}
          />

          <button
            onClick={handleCopyLink}
            className={`flex items-center gap-1.5 text-xs font-display font-bold px-3 py-1.5 rounded-lg border transition-all ${
              copied
                ? 'bg-green-500/20 text-green-400 border-green-500/40'
                : 'bg-[#22231d] text-[#ece8dc] border-[#3b3c32] hover:border-[#617143]'
            }`}
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span className="font-tactical">{roomId}</span>
          </button>

          <button
            onClick={handleLeave}
            className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#a63f31]/20 bg-[#a63f31]/[0.06] px-3 py-1.5 text-xs font-display font-medium text-[#8c352b] transition-colors hover:bg-[#a63f31] hover:text-white"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">LEAVE</span>
          </button>
        </div>
      </header>

      {/* Main Workspace Layout */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Interactive Tactical Canvas Area */}
        <main className="flex-1 relative h-full w-full overflow-hidden bg-[#2b2c24]">
          {activeMap ? (
            <CanvasWrapper
              currentMap={activeMap}
              maps={maps}
              onSelectMap={handleSelectMap}
              initialElements={room?.elements}
              roomId={roomId}
              onMapPointerMove={(position) => {
                lastMapPointer.current = position;
              }}
            />
          ) : (
              <div className="flex h-full items-center justify-center text-xs font-tactical text-[#b8b3a5]">
              LOADING MAP DATABASE...
            </div>
          )}
        </main>

        {/* Right Sidebar: Active Roster & Live Logs */}
        <aside
          className={`border-l border-[#3b3c32] bg-[#22231d] flex flex-col z-20 flex-shrink-0 transition-[width] duration-200 ${
            isSidebarCollapsed ? 'w-12' : 'w-72'
          }`}
        >
          {/* Roster Header */}
          <div
            className={`border-b border-[#3b3c32] flex ${
              isSidebarCollapsed
                ? 'flex-col items-center gap-3 p-2'
                : 'items-center justify-between gap-2 p-3.5'
            }`}
          >
            <button
              type="button"
              onClick={() => setIsSidebarCollapsed((collapsed) => !collapsed)}
              aria-label={`${isSidebarCollapsed ? 'Expand' : 'Collapse'} active operators sidebar`}
              title={`${isSidebarCollapsed ? 'Expand' : 'Collapse'} active operators`}
              aria-expanded={!isSidebarCollapsed}
              aria-controls="operator-sidebar-content"
              className={`flex items-center gap-1.5 rounded-lg border border-[#3b3c32] bg-[#191a15] text-[10px] font-tactical text-[#b8b3a5] transition-colors hover:border-[#617143] hover:text-[#ece8dc] ${
                isSidebarCollapsed ? 'px-1.5 py-1' : 'px-3 py-1'
              }`}
            >
              {isSidebarCollapsed ? (
                <ChevronLeft className="w-3 h-3" />
              ) : (
                <>
                  <Users className="w-3 h-3 text-[#617143]" />
                  <span>ACTIVE OPERATORS ({room?.members.length || 0})</span>
                  <ChevronRight className="w-3 h-3" />
                </>
              )}
            </button>

            {isSidebarCollapsed ? (
              <div className="flex flex-col items-center gap-1 text-[#b8b3a5]" title="Active operators">
                <Users className="w-4 h-4" />
                <span className="text-[10px] font-tactical">{room?.members.length || 0}</span>
              </div>
            ) : (
              <span className="text-[10px] font-tactical text-green-400 bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20">
                LIVE SYNC
              </span>
            )}
          </div>

          <div
            id="operator-sidebar-content"
            className="flex min-h-0 flex-1 flex-col"
            hidden={isSidebarCollapsed}
          >
            {room?.members.some((member) => member.id === socketId) && (
              <section className="border-b border-[#3b3c32] bg-[#191a15] p-3">
                <div className="mb-1">
                  <h2 className="text-sm font-medium text-[#ece8dc]">
                    Choose your agent
                  </h2>
                  <p className="mt-1 text-xs text-[#b8b3a5]">
                    Your pick is shared with the room.
                  </p>
                </div>
                <AgentPicker
                  agents={agents}
                  selectedAgent={currentAgent}
                  unavailableAgentIds={
                    room?.members.flatMap((member) =>
                      member.id !== socketId && member.agent ? [member.agent] : []
                    ) ?? []
                  }
                  isConnected={isConnected}
                  error={agentLoadError}
                  selectionError={agentSelectionError}
                  onSelect={handleSelectAgent}
                />
                <div className="mt-3 border-t border-[#3b3c32] pt-3">
                  <h3 className="mb-2 text-xs font-medium text-[#ece8dc]">
                    Choose an ability to ping
                  </h3>
                  {currentAgent ? (
                    <AgentAbilityPicker
                      abilities={currentAgent.abilities}
                      isConnected={isConnected}
                      onSelect={handleSelectAgentAbility}
                    />
                  ) : (
                    <p className="text-[10px] text-[#9298A5]">
                      Select your agent first to view its abilities.
                    </p>
                  )}
                  {abilityPingError && (
                    <p role="alert" className="mt-2 text-[10px] text-[#FF7B85]">
                      {abilityPingError}
                    </p>
                  )}
                </div>
              </section>
            )}

              {/* Member List */}
              <div className="p-3 space-y-2 overflow-y-auto flex-1">
            {room?.members.map((member) => {
              const isLeader = member.role === 'leader' || member.id === room.hostId;
              const isYou = member.id === socketId;
              const isSpeaking = isYou ? voice.isSpeakingLocally : voice.voiceStatuses[member.id]?.isSpeaking;
              const isMuted = isYou ? voice.isMuted : voice.voiceStatuses[member.id]?.isMuted;
              const selectedAgent = agents.find(
                (agent) =>
                  agent.uuid === member.agent ||
                  agent.displayName.toLowerCase() === member.agent?.toLowerCase()
              );

              return (
                <React.Fragment key={member.id}>
                  <div
                    className={`p-2.5 rounded-lg bg-[#22231d] border transition-colors flex items-center justify-between ${
                      isSpeaking
                        ? 'border-green-500 shadow-[0_0_12px_rgba(34,197,94,0.3)]'
                        : 'border-[#3b3c32] hover:border-[#525447]'
                    }`}
                  >
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center font-display font-black text-xs text-white shadow-sm flex-shrink-0 relative transition-transform ${
                        isSpeaking ? 'ring-2 ring-green-400 scale-105' : ''
                      }`}
                      style={{ backgroundColor: member.color }}
                    >
                      {selectedAgent?.displayIcon ? (
                        <Image
                          src={selectedAgent.displayIcon}
                          alt={selectedAgent.displayName}
                          width={28}
                          height={28}
                          className="h-full w-full rounded-lg object-cover"
                        />
                      ) : (
                        member.name.charAt(0).toUpperCase()
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-display font-medium text-[#ece8dc] truncate max-w-[120px]">
                          {member.name}
                        </span>
                        {isYou && (
              <span className="text-[9px] font-tactical text-[#aaa398]">(you)</span>
                        )}
                        {/* Voice Status Indicator */}
                        {isSpeaking ? (
                          <span className="text-green-400 animate-pulse" title="Speaking">
                            <Volume2 className="w-3 h-3" />
                          </span>
                        ) : isMuted ? (
                          <span className="text-[#9298A5]" title="Muted">
                            <MicOff className="w-2.5 h-2.5" />
                          </span>
                        ) : null}
                      </div>
                      <div className="text-[9px] font-tactical text-[#b8b3a5] flex items-center gap-1">
                        {isLeader ? (
                          <span className="text-[#bac795] flex items-center gap-1 font-medium">
                            <Crown className="w-2.5 h-2.5" /> LEADER
                          </span>
                        ) : (
                          <span>OPERATOR</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: member.color }}
                  />
                  </div>
                </React.Fragment>
              );
            })}
              </div>


              {/* Activity / Sync Stream */}
              <div className="border-t border-[#3b3c32] bg-[#22231d] p-3">
            <div className="mb-1.5 text-xs text-[#b8b3a5]">
              Room activity
            </div>
            <div className="max-h-28 space-y-1 overflow-y-auto font-tactical text-[10px] text-[#b8b3a5]">
              {activityLogs.length === 0 ? (
                <div className="text-[#938d7d]">No events recorded yet</div>
              ) : (
                activityLogs.map((log, i) => (
                  <div key={i} className="leading-tight text-[#b8b3a5]">
                    {log}
                  </div>
                ))
              )}
            </div>
              </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
