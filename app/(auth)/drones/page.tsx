// app/(auth)/drones/page.tsx
"use client";

import React from "react";
import Link from "next/link";
import drone1 from '../../../public/herobanner/Drone1.png';


type Drone = {
  id: string;
  title: string;
  tag: string;
  img: string;
  description: string;
  specs: { label: string; value: string }[];
};

const DRONES: Drone[] = [
  {
    id: "drone-scout",
    title: "Scout-X Pro",
    tag: "Lightweight Inspection",
    img: drone1.src,
    description:
      "A nimble, high-speed quadcopter optimized for rapid inspection sweeps and quick deployment. Great for tight spans and fast route coverage.",
    specs: [
      { label: "Flight Time", value: "28 min" },
      { label: "Camera", value: "4K RGB + 20× zoom" },
      { label: "Weight", value: "1.4 kg" },
    ],
  },
  {
    id: "drone-cine",
    title: "Sunset Ranger",
    tag: "Cinematic Long-Range",
    img: drone1.src,
    description:
      "Cinematic, long-range platform with exceptional low-light sensors and stabilized gimbal — ideal for evening & sunset inspections where contrast matters.",
    specs: [
      { label: "Flight Time", value: "35 min" },
      { label: "Camera", value: "Low-light 4K + Thermal-ready" },
      { label: "Range", value: "6 km" },
    ],
  },
  {
    id: "drone-iso",
    title: "Vector Isometric",
    tag: "Mapping & Visualization",
    img: drone1.src,
    description:
      "An isometric/illustration-styled concept drone — perfect for documentation, product pages, or as a visual representation in dashboards and reports.",
    specs: [
      { label: "Flight Time", value: "40 min (concept)" },
      { label: "Camera", value: "HD mapping sensors" },
      { label: "Use Case", value: "Mapping / Visualization" },
    ],
  },
];

export default function DronesPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Page hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(15,23,42,0.85) 0%, rgba(2,6,23,0.2) 50%, rgba(2,6,23,0.85) 100%)",
          }}
        />
        <div className="max-w-7xl mx-auto relative z-10 px-6 py-20">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
                Drone fleet &amp; systems
              </h1>
              <p className="mt-4 text-lg text-slate-200 max-w-xl">
                Browse our certified drone platforms — optimized for powerline inspection,
                thermal analysis, mapping, and on-demand maintenance. Each drone profile
                includes real-world specs, ideal use-cases, and deployment notes for pilots.
              </p>

              <div className="mt-6 flex flex-wrap gap-4">
                <Link href="/(auth)/missions" className="inline-block bg-sky-500 hover:bg-sky-400 px-5 py-3 rounded-md font-semibold">
                  View Missions
                </Link>
                <Link href="/(auth)/drones#fleet" className="inline-block border border-white/20 px-5 py-3 rounded-md hover:bg-white/5">
                  Explore Fleet
                </Link>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-2 max-w-sm">
                <div className="text-xs text-slate-400">Speed</div>
                <div className="text-xs text-slate-400">Range</div>
                <div className="text-xs text-slate-400">Payload</div>

                <div className="text-lg font-semibold">50km/h</div>
                <div className="text-lg font-semibold">6 km</div>
                <div className="text-lg font-semibold">2.5 kg</div>
              </div>
            </div>

            {/* Hero visual: composite of one of your images */}
            <div className="rounded-xl overflow-hidden shadow-2xl border border-white/10">
              <img
                src={drone1.src}
                alt="Sunset drone inspecting powerlines"
                className="w-full h-72 object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Fleet grid */}
      <section id="fleet" className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-4">Our Drone Varieties</h2>
        <p className="text-slate-300 mb-8 max-w-2xl">
          Carefully selected and tested platforms — each tuned for specific inspection workflows.
          Choose the drone that fits the mission profile: speed, endurance, sensing suite, and payload.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DRONES.map((d) => (
            <article key={d.id} className="bg-white/5 p-5 rounded-2xl border border-white/10 hover:scale-[1.01] transition transform">
              <div className="relative w-full h-48 rounded-lg overflow-hidden bg-slate-800">
                <img
                  src={d.img}
                  alt={d.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold">{d.title}</h3>
                  <div className="text-sm text-sky-300 mb-2">{d.tag}</div>
                  <p className="text-sm text-slate-300">{d.description}</p>
                </div>
                <div className="text-sm text-slate-400 text-right">
                  <div className="font-semibold">From</div>
                  <div className="mt-1 text-lg font-bold">₹ 2,49,000</div>
                </div>
              </div>

              <dl className="mt-4 grid grid-cols-3 gap-3 text-xs text-slate-300">
                {d.specs.map((s) => (
                  <div key={s.label} className="bg-white/3 p-2 rounded">
                    <dt className="text-2xs text-slate-400">{s.label}</dt>
                    <dd className="font-semibold">{s.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 flex items-center gap-3">
                <button className="px-4 py-2 bg-sky-500 hover:bg-sky-400 rounded-md text-white font-semibold">
                  Request Quote
                </button>
                <button className="px-4 py-2 border border-white/20 rounded-md text-white/90 hover:bg-white/5">
                  View Specs
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Features / CTA */}
      <section className="bg-gradient-to-r from-slate-900 to-slate-800 mt-12 py-12">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8 items-center">
          <div>
            <h3 className="text-xl font-bold">Why choose our fleet?</h3>
            <p className="text-slate-300 mt-2">
              We combine lightweight hardware with robust software: mission planning, live telemetry,
              AI-assisted defect detection and secure telemetry storage for compliance.
            </p>
            <div className="mt-4">
              <Link href="/(auth)/analytics" className="inline-block bg-white/10 px-4 py-2 rounded-md border border-white/20 hover:bg-white/5">
                Explore Analytics
              </Link>
            </div>
          </div>

          <div className="col-span-2 grid gap-4">
            <div className="flex gap-4">
              <div className="flex-1 p-4 bg-white/5 rounded-lg border border-white/10">
                <h4 className="font-semibold text-slate-100">Autonomous Routes</h4>
                <p className="text-slate-300 text-sm mt-2">Create repeatable inspection routes with geofencing and automated triggers.</p>
              </div>
              <div className="flex-1 p-4 bg-white/5 rounded-lg border border-white/10">
                <h4 className="font-semibold text-slate-100">Thermal + Visual</h4>
                <p className="text-slate-300 text-sm mt-2">Combine thermal imaging and RGB cameras to detect hotspots and mechanical wear.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-1 p-4 bg-white/5 rounded-lg border border-white/10">
                <h4 className="font-semibold text-slate-100">Fleet Health</h4>
                <p className="text-slate-300 text-sm mt-2">Automatic health reporting and scheduled maintenance alerts keep your fleet ready.</p>
              </div>
              <div className="flex-1 p-4 bg-white/5 rounded-lg border border-white/10">
                <h4 className="font-semibold text-slate-100">Compliance</h4>
                <p className="text-slate-300 text-sm mt-2">Flight logs, pilot sign-offs, and exportable inspection reports for audits.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <footer className="max-w-7xl mx-auto px-6 py-12">
        <div className="rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 p-8 text-white shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="text-2xl font-bold">Ready to deploy a drone team?</h3>
              <p className="text-slate-100 mt-2">Book a demo and pilot training for your technicians and operators.</p>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/(auth)/missions" className="px-6 py-3 bg-white text-slate-900 rounded-md font-semibold">
                Schedule Demo
              </Link>
              <Link href="/(auth)/drones" className="px-6 py-3 border border-white/30 rounded-md hover:bg-white/10">
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
