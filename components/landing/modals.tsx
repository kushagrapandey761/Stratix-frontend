'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ArrowRight, Check, Copy, Globe, Loader2, Lock, X } from 'lucide-react';
import { getSocket, Room } from '../../lib/socket';

export function CreateRoomModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [step, setStep] = useState<'form' | 'created'>('form');
  const [name, setName] = useState('');
  const [userName, setUserName] = useState('');
  const [desc, setDesc] = useState('');
  const [visibility, setVisibility] = useState<'private' | 'public'>('private');
  const [maxPlayers, setMaxPlayers] = useState(5);
  const [createdRoom, setCreatedRoom] = useState<Room | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const handleCreate = () => {
    if (!userName.trim()) {
      setError('Please provide your callsign.');
      return;
    }

    if (!name.trim()) {
      setError('Please provide a tactical room name.');
      return;
    }

    setIsLoading(true);
    setError(null);

    const socket = getSocket();

    // Ensure connection is active
    if (!socket.connected) {
      socket.connect();
    }

    socket.emit(
      'create_room',
      {
        name: name.trim(),
        description: desc.trim() || undefined,
        visibility,
        maxParticipants: maxPlayers,
        userName: userName.trim(),
      },
      (response) => {
        setIsLoading(false);
        if (response.success && response.room) {
          sessionStorage.setItem('stratix_callsign', userName.trim());
          console.log('Room created successfully:', response.room);
          setCreatedRoom(response.room);
          setStep('created');
        } else {
          setError(response.error || 'Failed to establish tactical room.');
        }
      }
    );
  };

  const handleClose = () => {
    setStep('form');
    setName('');
    setDesc('');
    setError(null);
    setCreatedRoom(null);
    onClose();
  };

  const handleCopy = () => {
    if (!createdRoom) return;
    const url = typeof window !== 'undefined' ? `${window.location.origin}/room/${createdRoom.id}` : '';
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={handleClose}
      />
      <div className="relative w-full max-w-md rounded-xl border border-[#3b3c32] bg-[#22231d] shadow-2xl animate-slide-up">
        <div className="flex items-center justify-between border-b border-[#3b3c32] p-5">
          <div>
            <div className="mb-1 text-sm text-[#bac795]">
              {step === "form" ? "NEW WAR ROOM" : "ROOM ESTABLISHED"}
            </div>
            <h2 className="text-lg font-display font-medium text-[#ece8dc]">
              {step === "form" ? "Create Room" : "Share & Deploy"}
            </h2>
          </div>
          <button
            onClick={handleClose}
            className="cursor-pointer p-1 text-[#b8b3a5] transition-colors hover:text-[#ece8dc]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === "form" ? (
          <div className="p-5 space-y-4">
            {error && (
              <div className="rounded-lg border border-[#a63f31]/25 bg-[#a63f31]/[0.06] p-3 text-xs text-[#8c352b]">
                ⚠️ {error}
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm text-[#b8b3a5]">
                Your Callsign / Name *
              </label>
              <input
                required
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="e.g. TenZ, ViperProtocol"
                className="w-full rounded-lg border border-[#3b3c32] bg-[#191a15] px-3 py-2.5 text-sm text-[#ece8dc] placeholder:text-[#938d7d] transition-colors focus:border-[#617143] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-[#b8b3a5]">
                Room Name *
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ascent B-Site Execute"
                className="w-full rounded-lg border border-[#3b3c32] bg-[#191a15] px-3 py-2.5 text-sm text-[#ece8dc] placeholder:text-[#938d7d] transition-colors focus:border-[#617143] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-[#b8b3a5]">
                Tactical Notes (optional)
              </label>
              <textarea
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="Brief strategy overview..."
                rows={2}
                className="w-full resize-none rounded-lg border border-[#3b3c32] bg-[#191a15] px-3 py-2.5 text-sm text-[#ece8dc] placeholder:text-[#938d7d] transition-colors focus:border-[#617143] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-[#b8b3a5]">
                Visibility
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(["private", "public"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVisibility(v)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-sm font-display font-semibold transition-all cursor-pointer ${
                      visibility === v
                        ? "border-[#617143] bg-[#617143]/10 text-[#ece8dc]"
                        : "border-[#3b3c32] text-[#b8b3a5] hover:border-[#525447]"
                    }`}
                  >
                    {v === "private" ? (
                      <Lock className="w-3.5 h-3.5" />
                    ) : (
                      <Globe className="w-3.5 h-3.5" />
                    )}
                    {v.charAt(0).toUpperCase() + v.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm text-[#b8b3a5]">
                Max players: <span className="text-[#ece8dc]">{maxPlayers}</span>
              </label>
              <input
                type="range"
                min={2}
                max={10}
                value={maxPlayers}
                onChange={(e) => setMaxPlayers(Number(e.target.value))}
                className="w-full accent-[#617143]"
              />
              <div className="mt-1 flex justify-between text-xs text-[#938d7d]">
                <span>2 players</span>
                <span>10 players</span>
              </div>
            </div>

            <button
              onClick={handleCreate}
              disabled={isLoading || !name.trim()}
              className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#617143] py-3 text-sm font-display font-medium text-white transition-colors hover:bg-[#52613a] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  INITIALIZING ROOM...
                </>
              ) : (
                "INITIALIZE WAR ROOM"
              )}
            </button>
          </div>
        ) : (
          <div className="p-5 space-y-4">
              <div className="rounded-lg border border-[#3b3c32] bg-[#191a15] p-4 text-center">
              <div className="mb-1 text-xs text-[#b8b3a5]">
                Official Room Code
              </div>
              <div className="text-3xl font-tactical font-medium tracking-widest text-[#bac795]">
                {createdRoom?.id}
              </div>
              <div className="mt-1 text-xs text-[#b8b3a5] font-display">
                {createdRoom?.name}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm text-[#b8b3a5]">
                Teammate Invitation Link
              </label>
              <div className="flex gap-2">
                <div className="flex flex-1 items-center truncate rounded-lg border border-[#3b3c32] bg-[#191a15] px-3 py-2 text-xs text-[#b8b3a5] font-tactical">
                  stratix.gg/room/{createdRoom?.id}
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className={`px-3 py-2 rounded-lg text-xs font-display font-bold transition-all flex items-center gap-1.5 ${
                    copied
                      ? "bg-green-500/20 text-green-400 border border-green-500/30"
                      : "border border-[#617143]/30 bg-[#617143]/10 text-[#bac795] hover:bg-[#617143]/15"
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <Link
              href={`/room/${createdRoom?.id}`}
              onClick={handleClose}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#617143] py-3 text-sm font-display font-medium text-white transition-colors hover:bg-[#52613a]"
            >
              Enter War Room
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export function JoinRoomModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [code, setCode] = useState('');
  const [userName, setUserName] = useState('');
  const [error, setError] = useState('');

  if (!open) return null;

  const handleJoin = () => {
    if (!userName.trim()) {
      setError('Please enter your callsign.');
      return;
    }

    let cleanCode = code.trim().toUpperCase();

    // If a full URL was pasted (e.g. http://localhost:3000/room/STRAT-8K9P), extract just the code
    if (cleanCode.includes('/ROOM/')) {
      cleanCode = cleanCode.split('/ROOM/').pop()?.split(/[?#]/)[0] || '';
    }

    if (cleanCode.length < 3) {
      setError('Please enter a valid room code or tactical link.');
      return;
    }

    // Persist chosen username into sessionStorage so the room route can use it
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('stratix_callsign', userName.trim());
    }

    setError('');
    onClose();
    router.push(`/room/${cleanCode}`);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-sm rounded-xl border border-[#3b3c32] bg-[#22231d] shadow-2xl animate-slide-up">
        <div className="flex items-center justify-between border-b border-[#3b3c32] p-5">
          <div>
            <div className="mb-1 text-sm text-[#bac795]">
              JOIN SESSION
            </div>
            <h2 className="text-lg font-display font-medium text-[#ece8dc]">
              Enter Room
            </h2>
          </div>
          <button
            onClick={onClose}
            className="cursor-pointer p-1 text-[#b8b3a5] transition-colors hover:text-[#ece8dc]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div>
            <label className="mb-2 block text-sm text-[#b8b3a5]">
              Your Callsign
            </label>
            <input
              required
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="e.g. TenZ, OmenMain"
              className="w-full rounded-lg border border-[#3b3c32] bg-[#191a15] px-3 py-2.5 text-sm text-[#ece8dc] placeholder:text-[#938d7d] transition-colors focus:border-[#617143] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-[#b8b3a5]">
              Room Code or Link
            </label>
            <input
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                setError("");
              }}
              placeholder="STRAT-XXXX or paste link"
              className={`w-full rounded-lg border bg-[#191a15] px-3 py-2.5 text-sm text-[#ece8dc] placeholder:text-[#938d7d] transition-colors focus:outline-none font-tactical tracking-widest ${
                error
                  ? "border-[#a63f31]"
                  : "border-[#3b3c32] focus:border-[#617143]"
              }`}
            />
            {error && (
              <p className="mt-1.5 text-xs text-[#8c352b]">
                {error}
              </p>
            )}
          </div>

          <button
            onClick={handleJoin}
            className="w-full cursor-pointer rounded-lg bg-[#617143] py-3 text-sm font-display font-medium text-white transition-colors hover:bg-[#52613a]"
          >
            CONNECT TO ROOM
          </button>
        </div>
      </div>
    </div>
  );
}
