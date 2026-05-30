import React from "react";

const HeroContent: React.FC = () => {
  return (
    <main className="flex-1 flex items-center px-12 pb-16">
      <div className="max-w-xl space-y-6">
        <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-sky-200/80">
          Drone Pilot System
        </p>

        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
          Automate powerline inspections with precision drone control.
        </h1>

        <p className="text-base md:text-lg text-slate-100/90">
          DronePower connects field drones, pilots, and analytics into one cloud
          platform — plan missions, stream live video, and detect faults in real
          time with AI-assisted workflows.
        </p>

        <div className="flex flex-wrap gap-4 pt-2">
          <button className="rounded-md px-7 py-3 text-sm md:text-base font-semibold bg-sky-500 hover:bg-sky-400 transition">
            Book a Live Demo
          </button>
          <button className="rounded-md px-7 py-3 text-sm md:text-base font-semibold border border-white/70 bg-white/5 hover:bg-white/10 transition">
            View Product Overview
          </button>
        </div>
      </div>
    </main>
  );
};
export default HeroContent;
