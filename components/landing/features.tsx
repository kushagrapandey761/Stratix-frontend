'use client';

import { Layers, Map, Share2, Shield, Users, Zap } from 'lucide-react';

const FEATURES = [
  {
    icon: Map,
    title: 'All 12 Maps',
    desc: 'Every official Valorant map — Ascent, Bind, Haven, Split, and more — rendered with high-res minimaps.',
  },
  {
    icon: Users,
    title: 'Real-Time Rooms',
    desc: "Invite your team into a private room. See everyone's cursor, drawings, and placements live.",
  },
  {
    icon: Zap,
    title: 'Full Drawing Suite',
    desc: 'Lines, arrows, freehand paths, pings, and text annotations — with undo/redo and color coding.',
  },
  {
    icon: Shield,
    title: 'Save Strategies',
    desc: 'This feature is in development and will be available later.',
  },
  {
    icon: Layers,
    title: 'Agent Assignment',
    desc: 'Assign agents to players, color-code their paths, and build cohesive team compositions.',
  },
  {
    icon: Share2,
    title: 'Instant Sharing',
    desc: 'Share a room code or invite link. Teammates join in seconds, no account needed.',
  },
];

export function Features() {
  return (
    <section id="features" className="bg-[#2b2c24] py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="mb-3 text-sm font-medium text-[#bac795]">Tools for the whole squad</div>
          <h2 className="font-display text-3xl font-medium text-[#ece8dc] md:text-4xl">
            Build the plan together
          </h2>
          <p className="mt-3 mx-auto max-w-xl text-sm text-[#b8b3a5]">
            Set up a room, work through the map, and keep everyone on the same call.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-[#3b3c32] bg-[#22231d] p-6 transition-colors hover:border-[#525447]"
            >
              <div
                className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg border border-[#3b3c32] bg-[#191a15]"
              >
                <feature.icon className="h-4 w-4 text-[#617143]" />
              </div>
              <h3 className="mb-2 font-display text-base font-medium text-[#ece8dc]">{feature.title}</h3>
              <p className="text-sm leading-6 text-[#b8b3a5]">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
