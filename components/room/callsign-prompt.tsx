import type { FormEvent } from 'react';

interface CallsignPromptProps {
  callsign: string;
  error: string;
  onCallsignChange: (callsign: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export function CallsignPrompt({
  callsign,
  error,
  onCallsignChange,
  onSubmit,
}: CallsignPromptProps) {
  return (
    <div className="min-h-screen bg-[#191a15] flex items-center justify-center p-4">
      <form
        onSubmit={onSubmit}
        className="max-w-md w-full bg-[#22231d] border border-[#3b3c32] rounded-xl p-8 space-y-5 shadow-tactical-card"
      >
        <div className="text-sm text-[#bac795]">
          Join room
        </div>
        <h1 className="text-xl font-display font-medium text-[#ece8dc]">
          Enter your callsign
        </h1>
        <p className="text-sm text-[#b8b3a5] font-body">
          Choose the name other operators will see in this room.
        </p>
        <div>
          <label
            htmlFor="room-callsign"
            className="mb-2 block text-sm text-[#b8b3a5]"
          >
            Callsign
          </label>
          <input
            id="room-callsign"
            autoFocus
            required
            value={callsign}
            onChange={(event) => onCallsignChange(event.target.value)}
            placeholder="e.g. TenZ, ViperProtocol"
            className="w-full rounded-lg border border-[#3b3c32] bg-[#191a15] px-3 py-2.5 text-sm text-[#ece8dc] placeholder:text-[#938d7d] transition-colors focus:border-[#617143] focus:outline-none"
          />
          {error && <p className="mt-1.5 text-xs text-[#8c352b]">{error}</p>}
        </div>
        <button
          type="submit"
          className="w-full rounded-lg bg-[#617143] py-3 text-sm font-display font-medium text-white transition-colors hover:bg-[#52613a]"
        >
          Join room
        </button>
      </form>
    </div>
  );
}
