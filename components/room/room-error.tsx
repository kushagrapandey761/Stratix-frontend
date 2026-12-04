import Link from 'next/link';
import { ArrowLeft, Radio } from 'lucide-react';

export function RoomError({ message }: { message: string }) {
  return (
    <div className="min-h-screen bg-[#191a15] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-[#22231d] border border-[#3b3c32] rounded-xl p-8 text-center space-y-4 shadow-tactical-card">
        <div className="w-12 h-12 rounded-xl bg-[#a63f31]/[0.06] border border-[#a63f31]/20 flex items-center justify-center mx-auto text-[#8c352b]">
          <Radio className="w-5 h-5" />
        </div>
        <div className="text-sm text-[#8c352b]">
          Room connection
        </div>
        <h2 className="text-xl font-display font-medium text-[#ece8dc]">
          Could not join this room
        </h2>
        <p className="text-sm text-[#b8b3a5] font-body">{message}</p>
        <div className="pt-4 flex gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-[#3b3c32] bg-[#2b2c24] px-5 py-2.5 text-xs font-display font-medium text-[#ece8dc] transition-colors hover:border-[#525447]"
          >
            <ArrowLeft className="w-4 h-4" />
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}
