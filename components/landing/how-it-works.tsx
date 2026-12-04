'use client';

const STEPS = [
  { num: '01', title: 'Create a Room', desc: 'Set a name, choose your visibility, and generate a unique room code in seconds.' },
  { num: '02', title: 'Invite Teammates', desc: 'Share the room code or link. Up to 10 players can join and collaborate live.' },
  { num: '03', title: 'Pick Your Map', desc: 'Choose from all 12 official Valorant maps. The minimap loads instantly.' },
  { num: '04', title: 'Draw & Strategize', desc: 'Use lines, arrows, pings, and text to build your perfect strategy on the canvas.' },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="mb-3 text-sm font-medium text-[#bac795]">From room to round plan</div>
          <h2 className="font-display text-3xl font-medium text-[#ece8dc] md:text-4xl">
            Four steps to a shared strategy
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {STEPS.map((step, index) => (
            <div key={step.num} className="relative">
              {index < STEPS.length - 1 && (
              <div className="hidden lg:block absolute top-6 left-full z-0 h-px w-full bg-[#3b3c32]" />
              )}
              <div className="relative z-10 rounded-xl border border-[#3b3c32] bg-[#22231d] p-5">
                <div className="mb-3 font-tactical text-sm tabular-nums text-[#bac795]">{step.num}</div>
                <h3 className="mb-2 font-display text-base font-medium text-[#ece8dc]">{step.title}</h3>
                <p className="text-sm leading-6 text-[#b8b3a5]">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
